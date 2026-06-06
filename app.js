import express from 'express';
import authRouter from "./routes/auth.routes.js";
import courseRouter from "./routes/course.routes.js";
import {PORT} from "./config/env.js";
import WorkFlowRouter from "./routes/workFlows.routes.js";
import {ConnectDB} from "./lib/Database.js";
// import {} from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// app.use(CookieParser)



app.use("/api/v1/auth", authRouter);
app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/workflows", WorkFlowRouter);

app.use("/",(req,res)=>{res.send("Welcome To AFT LEARNERS MANAGEMENT SYSTEM")})


app.listen(PORT,async()=>{
    console.log(`App is running on http://localhost:${PORT}`);
    await ConnectDB();
});