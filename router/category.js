const mongoose=require('mongoose')
const express=require('express')
const router=express.Router()
const categorySchema=require('../model/categoryModel')

router.post('/addcategory',async(req,res)=>{
    try{
        const postdata=req.body;
        const data=await categorySchema.create(postdata)
        res.status(200).json({message:data})
    }catch(error){
        res.status(400).json({error:error})
    }
})
module.exports=router