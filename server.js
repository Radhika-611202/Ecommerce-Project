require("dotenv").config();
const express=require('express')
const connectDB = require('./config/db')
const router=express.Router()
const Register=require('./router/register')
const Products=require('./router/product')

const Cart=require('./router/cart')
const Order=require('./router/order')
const Category=require('./router/category')
const wishlist=require('./router/wishlist')
const Review=require('./router/review')


const app=express()
app.use(express.json())
connectDB()
app.use('/public',express.static('public'))

app.use('/register',Register)
app.use('/product',Products)
app.use('/cart',Cart)
app.use('/order',Order)
app.use('/category',Category)
app.use('/wishlist',wishlist)
app.use('/review',Review)

app.listen(process.env.PORT,()=>{
    console.log("server running on port number 5000")
})