const mongoose=require('mongoose')

const cartSchema=new mongoose.Schema({
    userID:{
        type:mongoose.Types.ObjectId,
        ref:"userSchema"
    },
    productID:{
        type:mongoose.Types.ObjectId,
        ref:"productSchema"
    },
    quantity:Number,
    price:Number
})

module.exports=mongoose.model("cartSchema",cartSchema)