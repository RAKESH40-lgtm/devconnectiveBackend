const adminAuth =(req,res,next)=>{
    console.log("This is admin auth")
    const token = "xyx"
    if(token !== "xyx"){
        res.status(401).send("Unauthorized")
    }else{
        next()
    }
}
const userAuth =(req,res,next)=>{
    const token = "xysx"
    if(token !== "xyx"){
        res.status(401).send("Unauthorized")
    }else{
        next()
    }
}

module.exports ={adminAuth ,userAuth}