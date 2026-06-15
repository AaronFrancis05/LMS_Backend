import Course from "../Models/Course.js";
import WorkFlowClient from "../config/Upstash.js";
import * as url from "node:url";

export const createCourse = async (req,res)=>{
    try {
        const {title,description,instructorId,price,duration,image,studentsEnrolled} = req.body;
        const newCourse = await Course.create({title,description,instructorId,price,duration,image,studentsEnrolled});
        return res.status(201).json(newCourse);

    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});
    }

}

export const getCourses = async (req,res)=>{
try {
    const courses = await Course.find();
    return res.status(200).json(courses);
}catch (e) {
    console.error(e.message);
    return res.status(500).send({error:e.message});
}

}

export const getCourse = async (req,res)=>{
    const {id} = req.params;
    try {
        const course = await Course.findById(id);
        return res.status(200).json(course);
    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});
    }
}

export const updateCourse = async (req,res)=>{

}
export const enroll = async (req,res)=>{
    try {
        const {courseId,studentId} = req.body;
        const course = await Course.findById(courseId);
        course.studentsEnrolled.push(studentId);
        await course.save();
        // Trigger Student Course Workflow
        await WorkFlowClient.trigger({
            url: `http://localhost:5500/api/v1/workflows/enroll-course`, body: {courseId, studentId}
        }) ;
        return res.status(200).json({message:`Enrolled for ${course.title} successfully`,data:course});
    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});
    }
}
export const assign = async (req,res)=>{
    try {
        const {courseId,instructorId} = req.body;
        const course = await Course.findById(courseId);
        course.instructor= instructorId;
        await course.save();
        // Trigger Instructor Course Workflow
        await WorkFlowClient.trigger({
            url: `http://localhost:5500/api/v1/workflows/assign-course`, body: {courseId, instructorId}
        }) ;
        return res.status(200).json({message:`Assigned to ${course.title} successfully`,data:course});
    }catch (e) {
        console.error(e.message);
        return res.status(500).send({error:e.message});
    }
}

export const deleteCourse = async (req,res)=>{

}