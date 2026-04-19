const mongoose=require('mongoose')
const userSchema=require('../model/userModel')
const express=require("express")
const router=express.Router()
const bcrypt=require('bcrypt')
const loginSchema=require('../model/loginModel')
const jwt=require('jsonwebtoken')

router.post("/userRegister",async(req,res)=>{
    try{
        const postdata=req.body;
        if(postdata.password){
            postdata.password=await bcrypt.hash(postdata.password,10)
        }
        const data=await userSchema.create(postdata)
        res.status(200).json({message:"Data added"})

    }catch(error){
        res.status(400).json({error:error})
    }
})

router.post('/login',async(req,res)=>{
    try{
        const postdata=req.body;
        
        const userData=await userSchema.findOne({email:postdata.email})
        
        if(!userData){
            return res.status(400).json("You need to register")
        }
        
        const comparedpwd=await bcrypt.compare(postdata.password,userData.password)
        if(!comparedpwd){
           return res.status(400).json("user not found") 
        }
        const token = jwt.sign(
            { id: userData._id, role: userData.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );
        console.log(token , "token")
        const data=await loginSchema.create(postdata)
        res.status(200).json("Login successfull",token)
    }catch(error){
        res.status(400).json({error:error})
    }
})

module.exports=router