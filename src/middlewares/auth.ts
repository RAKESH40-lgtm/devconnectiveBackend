const jwt = require("jsonwebtoken");
const {User} =require("../models/user")
const { uservalidator } = require("../utils/validate");
const userAuth = async(req, res, next) => {
  try {
    const { Token } = req.cookies;
    if (Token === undefined || !uservalidator.isJWT(Token)) {
      throw new Error("Invalid credentials please login");
    }
    console.log(Token)
    const { _id } = jwt.verify(Token, "DevTill2040@");
    const findProfile = await User.findOne({ _id });
   console.log(findProfile)
    req.user=findProfile
    next()
  } catch (error) {
    res.status(401).send(`Can't give further details : ${error}`);
  }
};

module.exports = { userAuth };
