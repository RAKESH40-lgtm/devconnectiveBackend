const express = require('express')


const app =express()

app.use("/test",(req,res:string)=>{
    res.send("hello")
})


app.listen(8081 , ()=>{
    console.log("Listening at port 8081...")
})