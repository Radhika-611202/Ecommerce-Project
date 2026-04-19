const mongoose=require('mongoose')
const express=require('express')
const router=express.Router()
const wishlistSchema=require('../model/wishlistModel')

router.post('/add',async(req,res)=>{
    try{
        const {userID,productID}=req.body;
        // console.log(userID,productID)
        const data=await wishlistSchema.findOne({userID,productID})
       
        if(data){
            return res.status(200).json({meaasge:"This product already added in wishlist"})
        }
        const result=await wishlistSchema.create({userID,productID})
        res.status(200).json({message:"product added to the wishlist"})
    }catch(error){
        res.status(400).json({error:error})
    }
})

//fetch data using userId
router.get('/fetch/:id',async(req,res)=>{
    try{
        const data=await wishlistSchema.find({userID:req.params.id}).populate("productID")
        res.status(200).json({message:data})
    }catch(error){
        res.status(400).json({error:error})
    }
})
module.exports=router