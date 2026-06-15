import jwt from "jsonwebtoken";
import {JWT_SECRET} from "../config/env.js";
import User from "../Models/User.js";
 export const authorizeMiddleware =async (req, res, next)=>{
    try {
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
            token = req.headers.authorization.split(" ")[1];
        }
        if(!token){
            return res.status(401).send("No token provided");
        }
        const decoded = jwt.verify(token,JWT_SECRET)
        const user= await User.findById(decoded.userId);
        if(!user){
            return res.status(401).send("Unauthorized User");
        }
        req.user = user;
        next();

    }catch(err){
        next(err)
        return res.status(401).json({message:"Unauthorized",error:err.message});

    }

}

export const authorizeAdmin = (req, res, next) => {
    try {
        if( req.user.role !== 'admin'){
            return res.status(403).send({error: 'Access denied'});
        }
        next();
    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});

    }
};
export const authorizeStudent = (req, res, next) => {
    try {
        if( req.user.role !== 'admin'){
            return res.status(403).send({error: 'Access denied'});
        }
        next();
    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});

    }
};
