// const express = require("express");
// const mongoose = require("mongoose");
// const auth = require("./routes/auth")
import express from 'express'
import mongoose from 'mongoose'
import auth from './routes/auth.js'
import prod from './routes/product.js'

const app = express();
app.use(express.json())
app.use("/api/auth",auth)
app.use("/api/products",prod)
const dbConnect = async()=>{    
    await mongoose.connect("mongodb://localhost:27017/Products");
    console.log("database connected successfully");
}

app.listen(3000,()=>{
    dbConnect()
    console.log("this is the db connection")
})