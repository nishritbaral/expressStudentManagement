import express, { type Router } from "express";
import {
  deleteStudent,
  getAllStudents,
  getStudentById,
  getStudentCourse,
  insertStudent,
  updateStudent,
} from "../controller/student.controller.js";

const router: Router = express.Router();

router.route("/getallstudents").get(getAllStudents);
router.route("/getstudentcourse").get(getStudentCourse);
router.route("/getstudentbyid/:studentId").get(getStudentById);
router.route("/insertstudent").post(insertStudent);
router.route("/updatestudent/:studentId").put(updateStudent);
router.route("/deletestudent/:studentId").delete(deleteStudent);

export { router as userRouter };
