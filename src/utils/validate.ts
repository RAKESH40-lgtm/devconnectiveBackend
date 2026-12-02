const uservalidator = require("validator")
const signUpValidate = (data: any) => {
  const { firstName, lastName, emailId, passWord } = data;
  const checkKeysIncludes = [
    "firstName",
    "lastName",
    "emailId",
    "passWord",
    "age",
    "gender",
    "photoUrl",
    "aboutMe",
    "skills",
  ];
  const checkValidate = Object.keys(data).every((e) =>
    checkKeysIncludes.includes(e),
  );
  if (!checkValidate) {
    throw new Error("Something went wrong");
  }
  if(!firstName || !lastName){
    throw new Error("User Name is required")
  }
  if(!uservalidator.isEmail(emailId)){
    throw new Error("Enter valid email")
  }
  if(!uservalidator.isStrongPassword(passWord)){
    throw new Error("Enter strong password like User@123.")
  }

};

module.exports ={signUpValidate ,uservalidator}
