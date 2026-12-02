import express, { type Express, type Request, type Response } from "express";

const app: Express = express();
const bcrypt = require("bcrypt");
const { dbConnect } = require("./config/dbconnect");
const { User } = require("./models/user");
const { signUpValidate ,uservalidator } = require("./utils/validate");

app.use(express.json());
app.post("/signUp", async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, emailId, passWord } = req.body;
    signUpValidate(req.body);
    const passwordHash = await bcrypt.hash(passWord, 10);
    console.log(passwordHash);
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
    const userInfo= await User.findOne({emailId:emailId})
    const isAuth = await bcrypt.compare(passWord , userInfo?.passWord)
    if(!isAuth){
      throw new Error("Invalid credentials")
    }
    res.send("User loggedIn successful")
  } catch (error) {
    res.status(401).send(`Login unsuccessfull: ${error}`);
  }
});

app.get("/users", async (req: Request, res: Response) => {
  try {
    const users = await User.findOne(req.body);
    if (users.length === 0) {
      res.status(404).send("Users not found");
    }
    res.send(users);
  } catch (error) {
    res.status(404).send("Users not found");
  }
});
app.get("/feeds", async (req: Request, res: Response) => {
  try {
    const users = await User.find({});
    if (users.length === 0) {
      res.status(404).send("Users not found");
    }
    res.send(users);
  } catch (error) {
    res.status(404).send("Users not found");
  }
});

app.delete("/users", async (req: Request, res: Response) => {
  try {
    await User.deleteOne(req.body);
    res.send("User deleted Successfully");
  } catch (error) {
    res.status(404).send("Users not found");
  }
});
app.patch("/users", async (req: Request, res: Response) => {
  try {
    const checkKeysIncludes = ["userId", "photoUrl", "aboutMe", "skills"];
    const checkValidate = Object.keys(req.body).every((e) =>
      checkKeysIncludes.includes(e),
    );
    if (!checkValidate) {
      res.status(401).send("Not other then defined keys can be added ");
      return;
    }
    await User.findOneAndUpdate({ _id: req.body.userId }, { ...req.body });
    res.send("User Updated Successfully");
  } catch (error) {
    res.status(404).send("Users not found");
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
