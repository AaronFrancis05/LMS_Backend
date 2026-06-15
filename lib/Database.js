import mongoose from 'mongoose';
import {DB_URI, DB_URI_SRV} from "../config/env.js";

export const ConnectDB= async()=>{
    if(!DB_URI){
        console.error("Missing DB URI");
    }
    try {
        await mongoose.connect(DB_URI || DB_URI_SRV,{
            dbName:"LMS"
        });
        console.log("MongoDB Connected successfully.");
    }catch (err){
        //throw new Error("Failed to connect to MongoDB",err.message);
        console.error("Failed to connect to MongoDB",err.message);
    }
}