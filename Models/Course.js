import mongoose from "mongoose"

const CourseSchema= new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Please enter the course title"]
    },
    description:{
        type:String,
    },
    category:{
        type:String,
        enum:["Web Development","Mobile Development","Data Science","AI/ML","Cyber Security"],
        required:[true,"Please enter the course category"]
    },
    thumbnail:{
        type:String,
    },
    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    price:{
        type:Number,
        required:[true,"Please enter the course price"]
    },
    duration:{
        type:Number,
        required:[true,"Please enter the course duration"]
    },
    studentsEnrolled:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }]

})

export const Course= mongoose.models.Course || mongoose.model("Course",CourseSchema);