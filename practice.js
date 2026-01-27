let express = require("express")
let app = express()
let port = 2009
let body = require("body-parser")
app.use(body.json())
let mongoose = require("mongoose")

mongoose.connect("mongodb+srv://bharath:root@cluster0.wk09ip0.mongodb.net/").then(()=>{
console.log("db connected")
})

let marks = mongoose.model("marks",{
Tamil:Number,
English:Number,
Maths:Number,
Science:Number,
Socialscience:Number
})

app.post("/marks",async(req,res)=>{
    let {Tamil,English,Maths,Science,Socialscience} = req.body
    let data = new marks({Tamil,English,Maths,Science,Socialscience})
    await data.save()
    res.json({msg:"data saved crt",data})
})

app.get("/get",async(req,res)=>{
    let data = await mark.find()
     res.json({msg:"data saved crt",data})
})


app.put("/puts/:id",async(req,res)=>{
    let {id} = req.params
    let data = await signup.findByIdAndUpdate{id}
    data.Name = req.body.Name
    await data.save()
    res.json({msg:"data update sucessfully",data})
})

app.delete("/del/:id",async(req,res)=>{
      let {id} = req.params
    let data = await signup.findByIdAndDelete{id}
     res.json({msg:"data deleted",data})
})
 
app.listen(port,()=>{
    console.log("server running",port)
    
})   
