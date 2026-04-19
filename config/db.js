const mongoose=require('mongoose')

const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database created successfully")
    }catch(error){
        console.log("error occured",error)
    }
}

module.exports=connectDB