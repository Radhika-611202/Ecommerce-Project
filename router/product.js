const mongoose=require('mongoose')
const express=require('express')
const router=express.Router()
// const userSchema=require('../model/userModel')
const productSchema=require('../model/productModel')
const multer=require('multer')
const fs=require('fs')
const verifyToken=require('../middleware/auth')
const isAdmin=require('../middleware/admin')

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
         const dir='./public'
        if(!fs.existsSync(dir)){
            fs.mkdirSync(dir)
        }
        cb(null,dir)
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+'_'+file.originalname)
    }
})
const upload=multer({storage:storage,limits:{fieldSize:25*1024*1024}});
const multipleFile=upload.fields([{name:'profile',maxCount:1}])

router.post('/addproduct',multipleFile,verifyToken,isAdmin,async(req,res)=>{
    try{
        const postdata=req.body;
        const file=req.files;
        let img=""
        if(req.files && req.files.profile ){
            img=req.files.profile[0].path
        } 
        postdata.profile=img;
        const data=await productSchema.create(postdata)
        res.status(200).json({message:"Product added"})
    }catch(error){
        res.status(400).json({error:error})
    }
})

router.get('/fetchproduct',async(req,res)=>{
    try{
        const data=await productSchema.find()
        res.status(200).json({message:data})
    }catch(error){
        res.status(400).json({error:error})
    }
})

router.get('/search',async(req,res)=>{
    try{
        const postdata=req.query.name || " ";
        const data=await productSchema.find(
            {
                $or:[
                   { name:{$regex:postdata,$options:'i'}},
                   { brand:{$regex:postdata,$options:'i'}}
                ]
            }
        )
        res.status(200).json({message:data})
    }catch(error){
        res.status(400).json({error:error})
    }
})


//pagination
router.get('/pagination',async(req,res)=>{
    try{
        const page=parseInt(req.query.page)||1;
        const limit=parseInt(req.query.limit)||5;

        const skip=(page-1)*limit;

        const data=await productSchema.find().skip(skip).limit(limit)
        res.status(200).json({meaasge:data})
    }catch(error){
        res.status(500).json({error:error})
    }
})

//delete
router.delete('/remove/:id',async(req,res)=>{
    try{
        // const id=postdata.id
        const data=await productSchema.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"Data deleted"})
    }catch(error){
        res.status(400).json({error:error})
    }
})


module.exports=router

