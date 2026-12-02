const mongoose = require("mongoose");
const validator = require("validator");
const jwtToken =require("jsonwebtoken")
const { Schema } = mongoose;

const UserSchema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String },
  emailId: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: function (v: String) {
        if (!validator.isEmail(v)) {
          throw new Error(`${v} is not a valid email`);
        }
      },
    },
  },
  passWord: {
    type: String,
    validate: {
      validator: function (v: String) {
        if (!validator.isStrongPassword(v)) {
          throw new Error(`${v} is not a valid password`);
        }
      },
    },
  },
  age: { type: Number, min: 18, max: 60 },
  gender: {
    type: String,
    validate: {
      validator: function (v: String) {
        if (!["male", "Female", "Others"].includes(v)) {
          throw new Error(`only male , Female ,Others allowed`);
        }
      },
    },
  },
  photoUrl: {
    type: String,
    validate: {
      validator: function (v: String) {
        if (!validator.isURL(v)) {
          throw new Error(`${v} is not a valid URL`);
        }
      },
    },
    default:"https://img.magnific.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2187.jpg?semt=ais_hybrid&w=740&q=80"
  },
  aboutMe: { type: String, min: 0, max: 120,default:"Hey there! I am using DevTinder."},
  skills: { type: [String] },
});

UserSchema.methods.getJWT=function(){
 const token= jwtToken.sign({ _id: this._id }, "DevTill2040@")
 return token
}
const User = mongoose.model("User", UserSchema);

module.exports = { User };
