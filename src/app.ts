import express, { type Express, type Request, type Response } from "express";

const app: Express = express();
const cookieParser = require("cookie-parser");
const { dbConnect } = require("./config/dbconnect");
const {authRouter}=require("./routes/auth")
const {profileRouter}=require("./routes/profile")

app.use(express.json());
app.use(cookieParser());
//API routes

app.use("/",authRouter)
app.use("/",profileRouter)



dbConnect()
  .then(() => {
    console.log("DB connected successfully");
    app.listen(8081, () => {
      console.log("Server started");
    });
  })
  .catch((err: unknown) => console.log(err));
