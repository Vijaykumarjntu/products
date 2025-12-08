// const express = require("express")
// const user = require("../models/User")
import express from 'express'
import user from '../models/User.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()

router.post("/register", async (req, res) => {
    const {name,email,password} = req.body
    console.log("this is the password");
    console.log(password);
    const hashedPassword = await bcrypt.hash(password.toString(),10)
    const newUser = new user({name,email,password:hashedPassword})
    await newUser.save();
    // await user.save({name,email})
    console.log("user detailed saved successfully");
})

router.post("/login",async(req,res)=>{
    const {name,email,password} = req.body 
    const existingUser = await user.findOne({name})
    if(!existingUser){
        return res.status(404).json({message:"use is not there you idiot"})
    }
    console.log(existingUser);
    const isSame = await bcrypt.compare(password,existingUser.password)
    if(!isSame){
        return res.status(404).json({message:"wrong password half idiot"})
    }

    const jwtToken = jwt.sign({name},"secret",{expiresIn:30})
    return res.status(201).json({message:"that's my boy",token:jwtToken})
})

export default router;