


let express = require("express")
let app = express()
let port = 2005
let body = require("body-parser")
app.use(body.json())
let mongoose = require("mongoose")
let cors = require("cors")

app.use(body.json())
app.use(cors())
mongoose.connect("mongodb+srv://bharath:root@cluster0.wk09ip0.mongodb.net/?appName=Cluster0").then(()=>{
console.log("db connected")
})

let signup = mongoose.model("signup",{
Name:String,
Email:String,
Password:String,
Age:Number
})

app.post("/signup",async(req,res)=>{
    let {Name,Email,Password,Age} = req.body
    let data = new signup({Name,Email,Password,Age})
    await data.save()
    res.json({msg:"data saved crt",data})
})

app.get("/get",async(req,res)=>{
    let data = await signup.find()
     res.json({msg:"data saved crt",data})
})

app.put("/puts/:id",async(req,res)=>{
    let { id } = req.params
    let data = await signup.findByIdAndUpdate(id)
    data.Name = req.body.Name
    await data.save()
    res.json({msg:"data update sucessfully",data})
})

app.delete("/del/:id",async(req,res)=>{
      let {id} = req.params
    let data = await signup.findByIdAndDelete(id)
     res.json({msg:"data deleted",data})
})

app.listen(port,()=>{
    console.log("server running",port)
    
})                                      