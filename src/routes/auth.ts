import express, { type Express, type Request, type Response } from "express";

const authRouter  = express.Router()
const bcrypt = require("bcrypt");
const { signUpValidate, uservalidator } = require("../utils/validate");
const { User } = require("../models/user"); 


authRouter.post("/signUp", async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, emailId, passWord } = req.body;
    signUpValidate(req.body);
    const passwordHash = await bcrypt.hash(passWord, 10);
    const userAdd = new User({
      firstName,
      lastName,
      emailId,
      passWord: passwordHash,
    });
    await userAdd.save();
    res.send("User  created successfully");
  } catch (error) {
    res.status(401).send(`User not created: ${error}`);
  }
});

authRouter.post("/login", async (req: Request, res: Response) => {
  try {
    const { emailId, passWord } = req.body;
    if (!uservalidator.isEmail(emailId)) {
      throw new Error("Enter valid email");
    }
    const userInfo = await User.findOne({ emailId: emailId });
    const isAuth = await bcrypt.compare(passWord, userInfo?.passWord);
    if (!isAuth) {
      throw new Error("Invalid credentials");
    }
    const token =await userInfo.getJWT();
    res.cookie("Token", token, { httpOnly: true });
    res.send("User loggedIn successful");
  } catch (error) {
    res.status(401).send(`Login unsuccessfull: ${error}`);
  }
});
authRouter.post("/logout", async (req: Request, res: Response)=>{
res.cookie("Token",null,{
    expires:new Date(Date.now())
}).send("Log out successfully")
})

module.exports={authRouter}