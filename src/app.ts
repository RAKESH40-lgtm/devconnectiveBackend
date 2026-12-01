import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

const { dbConnect } = require("./config/dbconnect");
const { User } = require("./models/user");

app.use(express.json());
app.post("/signUp", async (req: Request, res: Response) => {
  try {
    const checkKeysIncludes=["firstName","lastName","emailId","passWord","age","gender","photoUrl","aboutMe","skills" ]
    const checkValidate = Object.keys(req.body).every(e=>checkKeysIncludes.includes(e))
    if(!checkValidate){
      res.status(401).send("Not other then defined keys can be added ")
      return
    }
    const userAdd = new User(req.body);
    await userAdd.save();
    res.send("User  created successfully");
  } catch (error) {
    res.status(401).send(`User not created: ${error}`);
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
     const checkKeysIncludes=["userId","photoUrl","aboutMe","skills" ]
    const checkValidate = Object.keys(req.body).every(e=>checkKeysIncludes.includes(e))
    if(!checkValidate){
      res.status(401).send("Not other then defined keys can be added ")
      return
    }
    await User.findOneAndUpdate(
      { _id: req.body.userId },
      { ...req.body },
    );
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
