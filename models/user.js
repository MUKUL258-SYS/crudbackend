const mongoose=require("mongoose");
const schema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})
const user=new mongoose.model("user",schema);
module.exports=user;