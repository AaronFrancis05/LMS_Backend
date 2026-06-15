import {Router} from 'express';
import {
    createCourse,
    deleteCourse,
    enroll,
    assign,
    getCourse,
    getCourses,
    updateCourse
} from "../controllers/course.controller.js";
import {authorizeAdmin, authorizeMiddleware, authorizeStudent} from "../middleware/authorization.middleware.js";

const courseRouter = Router();

courseRouter.post('/',authorizeMiddleware,authorizeAdmin, createCourse);

courseRouter.get("/",getCourses)

courseRouter.get('/:id', getCourse);

courseRouter.put('/:id', updateCourse);
courseRouter.patch('/enroll/:id',enroll);
courseRouter.patch('/assign/:id',assign);

courseRouter.delete('/:id', deleteCourse);


export default courseRouter;