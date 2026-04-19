const mongoose=require('mongoose')

const wishlistSchema=new mongoose.Schema({
    userID:{
        type:mongoose.Types.ObjectId,
        ref:'userSchema'
    },
    productID:{
        type:mongoose.Types.ObjectId,
        ref:'productSchema'
    }
})

module.exports=mongoose.model('wishlistSchema',wishlistSchema)