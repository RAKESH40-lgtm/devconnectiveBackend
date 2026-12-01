const mongoose = require("mongoose");
const validator = require("validator");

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
  },
  aboutMe: { type: String, min: 0, max: 120 },
  skills: { type: [String] },
});

const User = mongoose.model("User", UserSchema);

module.exports = { User };
