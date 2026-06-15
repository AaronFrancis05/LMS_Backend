import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:"String",
        required:[true,'Please enter your name'],
        minLength:3,
    },
    email:{
        type:"String",
        required:[true,'Please enter your email'],
        unique:true,
    },
    password:{
        type:"String",
        required:[true,'Please enter your password'],
        minLength:6
    },
    role:{
        type:"String",
        enum:['student','instructor','admin'],
    },
    profileImage:{
        type:"String",
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    verificationToken:{
        type:"String",
    },
    verificationTokenExpiresAt:{
        type:"Date"
    }
},{
    timestamps:true,
})

// userSchema.pre("save", async function (next) {
//
// })
const User= mongoose.models.User || mongoose.model("User",userSchema)
export default User;