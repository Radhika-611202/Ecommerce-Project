const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    phone:Number,
    address:String,
    role:{
        type:String,
        enum:['Admin','User'],
        default:'User'
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
})

module.exports=mongoose.model("userSchema",userSchema)