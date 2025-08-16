//import express from 'express';
const express=require("express");
const mongoose=require("mongoose");
//const config=require("dotenv");
require("dotenv").config({ path: "./config.env" });
const userRouter=require("./routes/users.js");
const app = express();
app.use(express.json());
app.use("/users", userRouter);
console.log(process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: "backenddatabase2"
}).then((c)=>console.log("Database Connected"))
.catch((err)=>console.log(err));
app.get("/",(req,res)=>{
    res.send("Hello from project2");
})

app.listen(3333, () => {
  console.log('Server is running on port 3333');
});
