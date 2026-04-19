const mongoose=require('mongoose')
const productSchema=new mongoose.Schema({
    name:String,
    description:String,
    price:Number,
    category:String,
    stock:String,
    profile:String,
    brand:String,
    createdAt:{
        type:Date,
        default:Date.now()
    },
    categoryID:{
        type:mongoose.Types.ObjectId,
        ref:'categorySchema'
    }
})

module.exports=mongoose.model("productSchema",productSchema)