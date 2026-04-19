const mongoose=require('mongoose')

const ReviewSchema=new mongoose.Schema({
    userID:{
        type:mongoose.Types.ObjectId,
        ref:'userSchema',
    },
    productID:{
        type:mongoose.Types.ObjectId,
        ref:"productSchema"
    },
    review:{
        type:Number,
        max:5,
        min:1
    },
    comments:String
})

module.exports=mongoose.model('reviewSchema',ReviewSchema)