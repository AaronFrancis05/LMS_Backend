import {Course} from "../Models/Course.js";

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

export const deleteCourse = async (req,res)=>{

}