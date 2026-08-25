import express, { type Router } from "express";
import {
  deleteCourse,
  getAllCourses,
  insertCourse,
  updateCourse,
} from "../controller/course.controller.js";

const router: Router = express.Router();

router.route("/insertcourse").post(insertCourse);
router.route("/getallcourses").get(getAllCourses);
router.route("/updatecourse/:courseId").put(updateCourse);
router.route("/deletecourse/:courseId").delete(deleteCourse);

export { router as courseRouter };
