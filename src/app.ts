import express, { type Express } from "express";
import { apiRouter } from "./api/routes/api.routes.js";
import { userRouter } from "./api/routes/student.route.js";
import { courseRouter } from "./api/routes/course.route.js";
import cors from "cors";

const app: Express = express();

app.use(express.json());
app.use(cors());

app.use(apiRouter);
app.use(userRouter);
app.use(courseRouter);

export default app;
