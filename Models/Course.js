import mongoose from "mongoose"

const CourseSchema= new mongoose.Schema({
    title:{
        type:String,
        enum:["Software Engineering","Information Technology","Computer Science"],
        required:[true,"Please enter the course title"]
    },
    description:{
        type:String,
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
    studentsEnrolled:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }],
    courseUnits:[{type:mongoose.Schema.Types.ObjectId,ref:"Course_Unit"}]

})
const Course= mongoose.models.Course || mongoose.model("Course",CourseSchema);
export default Course;