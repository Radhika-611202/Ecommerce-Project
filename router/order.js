const mongoose=require('mongoose')
const express=require('express')
const router=express.Router()
const orderSchema=require('../model/orderModel')


router.post('/placeorder',async(req,res)=>{
    try{
        const postdata=req.body;
        const data=await orderSchema.create(postdata)
        res.status(200).json({message:data})
    }catch(error){
        res.status(400).json({error:error})
    }
})

module.exports=router