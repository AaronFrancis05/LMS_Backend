
import {serve} from"@upstash/workflow/express";
import User from "../Models/User.js";
import {sendEmail} from "../config/Mailer.js";
import {Verification} from "../Templates/Verification/Verification.js";
import Course from "../Models/Course.js";
import {CourseEnrollmentEmail} from "../Templates/Course/CourseEnrollment.js";
import {CourseAssignmentEmail} from "../Templates/Course/CourseAssignment.js";


// Verification  Workflows
export const sendVerificationCode= serve(async (context)=>{
    const {userId,verificationToken} = context.requestPayload;
    console.log(userId,verificationToken,"Sending Token")

    await context.run("send-verificationCode",async ()=>{
        const user = await User.findOne({_id: userId});
        await sendEmail({
            to:user.email,
            subject:"Verification Code.",
            html:Verification(verificationToken),
        });


    })


    });


export const verifyEmail = async (req,res)=>{
    const {verificationToken,userId} = req.body;


    try {
        const verifiedUser=await User.findOne({_id:userId,verificationToken,verificationTokenExpiresAt:{$gt:Date.now()}});
        if(!verifiedUser){
            throw new Error("Invalid or Expired Code, Please try again!!");

        }
        verifiedUser.isVerified=true;
        verifiedUser.verificationToken=undefined;
        verifiedUser.verificationTokenExpiresAt=undefined
        await verifiedUser.save();

        return res.status(200).json({user:verifiedUser,message:"Email verified successfully"});

    }catch(err){
        return res.status(500).json({
            error: "Unable to verify email",
            details: err.message
        });
    }
}

// Enroll Student Course Workflow

export const enrollStudentInCourse = serve(async (context)=>{
    const {courseId,studentId} = context.requestPayload;
    await context.run("enroll-student-in-course",async ()=>{
        const course = await Course.findById(courseId);
        const student = await User.findById(studentId);
        await sendEmail({
            to:student.email,
            subject:`Enrolled in ${course.title}` ,
            html:CourseEnrollmentEmail({student,course})
        })
        console.log(courseId,studentId,`Enrolled Student in ${course.title}`)
    })
    })

export const assignCourse = serve(async (context)=>{
    const {courseId,instructorId} = context.requestPayload;
    await context.run("assign-instructor-in-course",async ()=>{
        const course = await Course.findById(courseId);
        const instructor = await User.findById(instructorId);
        await sendEmail({
            to:instructor.email,
            subject:`Enrolled in ${course.title}` ,
            html:CourseAssignmentEmail({instructor,course})
        })
        console.log(courseId,instructorId,`Enrolled Student in ${course.title}`)
    })
});