const express=require("express");
const router=express.Router();
const user=require("../models/user.js")
router.get("/all",async(req,res)=>{
const users=await user.find();
    res.json({
        success:true,
        users,
    })
})
router.post("/new",async(req,res)=>{
    await user.create({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password
    })
    res.status(201).cookie("token", "dummy_token").json({
        success:true,
        message:"User created successfully"
    })
})
router.get("/:id",async(req,res)=>{

   const user=await user.findById(req.params.id);
   if(!user){
       return res.status(404).json({
         success:false,
         message:"User not found"
       })
   }
   res.json({
       success:true,
       user
   })
})
module.exports=router;