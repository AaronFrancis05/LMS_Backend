import {Router} from 'express';
import {createCourse, deleteCourse, getCourse, getCourses, updateCourse} from "../controllers/course.controller.js";
import {authorize} from "../middleware/authorization.middleware.js";

const courseRouter = Router();

courseRouter.post('/',authorize, createCourse);

courseRouter.get("/",getCourses)

courseRouter.get('/:id', getCourse);

courseRouter.put('/:id', updateCourse);

courseRouter.delete('/:id', deleteCourse);


export default courseRouter;