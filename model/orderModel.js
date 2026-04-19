const mongoose=require("mongoose")

const orderSchema=new mongoose.Schema({
    userID:{
        type:mongoose.Types.ObjectId,
        ref:"userSchema"
    },
    product:String,
    totalamt:Number,
    paymentMethod:String,
    orderStatus:{
        type:String,
        enum:["Pending","shipped","delivered","canceled"],
        default:"Pending"
    },
    deliveryAddress:String,
    orderDate:Date
})

module.exports=mongoose.model("orderSchema",orderSchema)