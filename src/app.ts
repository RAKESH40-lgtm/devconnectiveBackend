import express, { type Express, type Request, type Response } from "express";

const app: Express = express();
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const { dbConnect } = require("./config/dbconnect");
const { User } = require("./models/user");
const {userAuth}=require("./middlewares/auth")
const { signUpValidate, uservalidator } = require("./utils/validate");

app.use(express.json());
app.use(cookieParser());

app.post("/signUp", async (req: Request, res: Response) => {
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

app.post("/login", async (req: Request, res: Response) => {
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
app.get("/profile",userAuth, async (req: Request, res: Response) => {
  try {
    
    res.send(req?.user);
  } catch (error) {
    res.status(401).send(`Can't give further details : ${error}`);
  }
});


dbConnect()
  .then(() => {
    console.log("DB connected successfully");
    app.listen(8081, () => {
      console.log("Server started");
    });
  })
  .catch((err: unknown) => console.log(err));
