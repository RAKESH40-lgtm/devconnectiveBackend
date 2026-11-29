import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

const { dbConnect } = require("./config/dbconnect");
const { User } = require("./models/user");

app.post("/signUp", async (req : Request , res : Response) => {
  try {
    const userData = {
      firstName: "skanda",
      lastName: "C",
      emailId: "s@gmail.com",
      passWord: "abchdjd12",
      age: 28,
      gender: "male",
    };
    const userAdd = new User(userData);
    await userAdd.save();
    res.send("User  created successfully");
  } catch (error) {
    res.status(401).send("User not created ");
  }
});
dbConnect()
  .then(() => {
    console.log("DB connected successfully");
    app.listen(8081, () => {
      console.log("Server started");
    });
  })
  .catch((err:unknown) => console.log(err));
