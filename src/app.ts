import express, { type Express, type Request, type Response } from "express";

const {adminAuth,userAuth} = require("./middlewares/auth")
const app: Express = express();

app.use("/admin" ,adminAuth)

app.get("/admin/getUser",(req : Request, res : Response)=>{
    res.send("Send users data")
})

app.get("/user",userAuth ,(req : Request ,res :Response)=>{
    res.send("User details fetched successfully")
})

app.use("/", (err,req,res,next)=>{
    if(err){
        res.status(500).send("Something went wrong !!")
    }
})


app.listen(8081 , ()=>{
    console.log("Listening at port 8081...")
})