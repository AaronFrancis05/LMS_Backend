import {Router} from 'express';
import {
    assignCourse,
    enrollStudentInCourse,
    sendVerificationCode,
    verifyEmail
} from "../controllers/workflow.controller.js";

const WorkFlowRouter = Router();

WorkFlowRouter.post("/verify-email",sendVerificationCode);
WorkFlowRouter.post("/verify-emails",verifyEmail)

WorkFlowRouter.post("/onboarding",(req,res)=>{})

WorkFlowRouter.post("/enroll-course",enrollStudentInCourse)
WorkFlowRouter.post("/assign-course",assignCourse)

export default WorkFlowRouter