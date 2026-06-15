import mongoose from 'mongoose';

const CourseUnitSchema=new mongoose.Schema({
    title:{
        type:String,
        enum:["Web Development","Mobile Development","Data Science","AI/ML","Cyber Security"],

    },
    description:String,
    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    duration:{
        type:Number,
        defaultValue:3
    },
    thumbnail:String,
    students:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        }
    ]

});

const Course_Unit = mongoose.models.Course_Unit || mongoose.model("Course_Unit",CourseUnitSchema);
export default Course_Unit;