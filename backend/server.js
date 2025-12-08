// const express = require("express");
// const mongoose = require("mongoose");
// const auth = require("./routes/auth")
import express from 'express'
import mongoose from 'mongoose'
import auth from './routes/auth.js'
import prod from './routes/product.js'
import cart from './routes/cart.js'
import order from './routes/order.js'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
dotenv.config()

const app = express();
app.use(express.json())
app.use(cors())
app.use("/api/auth",auth)
app.use("/api/products",prod)
app.use("/api/cart",cart)
app.use("/api/order",order)

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/images",express.static(path.join(__dirname,"images")))
const dbConnect = async()=>{    
    await mongoose.connect("mongodb://localhost:27017/Products");
    console.log("database connected successfully");
}

app.listen(5000,()=>{
    dbConnect()
    console.log("this is the db connection")
})