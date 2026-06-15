import User from "../Models/User.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import {JWT_EXPIRES_IN, JWT_SECRET, PORT} from "../config/env.js";
import WorkFlowClient from "../config/Upstash.js"
import {generateVerificationCode} from "../utils/VerificationCode.js";
import mongoose from "mongoose";

export const registerUser= async (req,res)=>{
    const session = await mongoose.startSession();
    try {
        session.startTransaction();
        const { name,email, password,role, } = req.body;
        if(!name || !email || !password || !role){
           return res.status(400).send({error:"Missing credentials"});
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(password,salt);

        // const verificationToken = crypto.randomBytes(32).toString("hex");
        const verificationToken= generateVerificationCode();
        const verificationTokenExpiresAt= Date.now()+ 5*60*1000

        const [newUser] = await User.create([{name, email, password:hashedPassword,role,verificationToken,verificationTokenExpiresAt}],{session});
        console.log(newUser)
        const Token=await jwt.sign(  { userId: newUser._id },JWT_SECRET,{expiresIn: JWT_EXPIRES_IN})
        const user = {
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            verificationToken,verificationTokenExpiresAt
        };

        console.log("Triggering verification workflow...");
        await WorkFlowClient.trigger({
            url:"http://localhost:5500/api/v1/workflows/verify-email",
            body:{
                userId:user._id,
                verificationToken
            }
        })
        await session.commitTransaction()
        await session.endSession()


        return res.status(201).json({user,token:Token});
    }catch(err){
        await session.abortTransaction()
        await session.endSession()
        console.error(err.message);
        res.status(500).send({error:`Something went wrong: ${err.message}`});
    }

}
export const verifyEmail=(req,res,next)=>{

}
export const loginUser=async (req,res,next)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email})
        if(!user){

            return res.status(404).send({error:"No user Found"});
        }
        const validPassword= await bcrypt.compare(password,user.password);
        if (!validPassword){
            return res.status(401).send({error:"Invalid password"});
        }

        const Token=jwt.sign({userId:user._id},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN})
        return res.status(200).json({user,token:Token});

    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});
    }

}

export const logoutUser=(req,res,next)=>{}