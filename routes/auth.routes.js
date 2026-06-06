import {Router} from 'express';
import {loginUser, registerUser, verifyEmail} from "../controllers/auth.controller.js";
const authRouter = Router();

authRouter.post('/register', registerUser)

authRouter.post("/verify-email", verifyEmail)

authRouter.post('/login', loginUser)

authRouter.post('/logout', loginUser)


export default authRouter