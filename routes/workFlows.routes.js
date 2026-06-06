import {Router} from 'express';
import {sendVerificationCode, verifyEmail} from "../controllers/workflow.controller.js";

const WorkFlowRouter = Router();

WorkFlowRouter.post("/verify-email",sendVerificationCode);
WorkFlowRouter.post("/verify-emails",verifyEmail)

WorkFlowRouter.post("/onboarding",(req,res)=>{})

WorkFlowRouter.post("/enroll-course",(req,res)=>{})

export default WorkFlowRouter