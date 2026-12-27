const express = require("express")
const userModel = require("../models/users.jsx")
const otpModel = require("../models/otpModel.jsx")
const otpGenerator = require("otp-generator")
const sendEmail = require("../extra/sendEmail.jsx")
const jwt = require("jsonwebtoken")



// const signupController = async (req,res) =>{
//     try{
//         const {name,email,password} = req.body 
//         const userExists = await userModel.findOne({email})
//         if(userExists){
//             return res.status(400).json({success:false,message:"User Already Exists"})
//         }

//         const response = await userModel.create({name,email,password})
//         return res.status(200).json({success:true,message:"User Registered Successfully",response})

//     }catch(err){
//        return res.status(500).json({success:false,message:"Server Error"})
//     }
// }

const sendOtpController = async (req,res) =>{
    try{

        const {name,email,password} = req.body
        const userExists = await otpModel.findOne({email})
        if(userExists){
            return res.status(400).json({success:false,message:"User Already Exists"})
        }

        const otp = otpGenerator.generate(6,{
            upperCaseAlphabets:false,
            lowerCaseAlphabets:false,
            specialChars:false,
            digits:true
        })
        try{
            await sendEmail(email,"Otp Sent",otp)
        }catch(err){
            console.log(err)
        }

        const otpMod = await otpModel.create({name,email,password,otp})
        return res.status(200).json({success:true,message:"Otp Send Successfully",otpMod})

    }catch(err){
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
} 

const verifyOtpController = async (req,res) =>{
    try{
        const {otpVal,name,email,password} = req.body

        const user = await otpModel.findOne({email})
        if(!user){
            return res.status(400).json({success:false,message:"User Does not Exist"})
        }

        if(otpVal !== user.otp){
           return res.status(400).json({success:false,message:"Wrong Otp"}) 
        }

        await userModel.create({name,email,password})

        return res.status(200).json({success:true,message:"Otp Verified Successfully"}) 



    }catch(err){
        console.log(err)
    }
}

const loginController = async (req,res) =>{
    try{
        const {email,password} = req.body
        const userExists = await userModel.findOne({email})
        if(!userExists){
            return res.status(400).json({success:false,message:"User Does not Exist"})
        }

        if(password !== userExists.password){
            return res.status(400).json({success:false,message:"Wrong Credentials"})
        }

        const token = await jwt.sign({id : userExists._id,role : "user"},"JWT_SECRET",{expiresIn:"10d"})

        return res.status(200).json({success:true,message:"Logged In Successfull",token,userExists})

    }catch(err){
        console.log(err)
    }
}

module.exports = {sendOtpController,verifyOtpController,loginController}