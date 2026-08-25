import { type Request, type Response } from "express";
import pool from "../../connectDB/connect.DB.js";

export const insertCourse = async (req: Request, res: Response) => {
  const newCourse = req.body;
  if (!newCourse.course_name) {
    return res.status(400).send({ message: "Course cannot be empty" });
  }
  try {
    await pool.query(`INSERT INTO courses (course_name) VALUES ($1)`, [
      newCourse.course_name,
    ]);
    return res.status(200).send({ message: "Course Added successfully" });
  } catch (error) {
    console.log(error.message);
    return res
      .status(400)
      .send({ message: "Failed to query", error: error.message });
  }
};

export const getAllCourses = async (req: Request, res: Response) => {
  let courses;
  try {
    courses = await pool.query("SELECT * FROM courses");
  } catch (error) {
    console.log(error.message);
  }

  if (!courses) {
    return res.status(400).send({ message: "No course found." });
  }
  return res
    .status(200)
    .send({ message: "Course found Successfully", courseList: courses.rows });
};

export const updateCourse = async (req: Request, res: Response) => {
  let { courseId } = req.params;
  let newCourseName = req.body;

  if (!courseId) {
    return res.status(400).send({ message: "No course id" });
  }

  if (!newCourseName.course_name) {
    return res.status(400).send({ message: "Course cannot be empty" });
  }
  try {
    await pool.query(
      `UPDATE courses SET course_name =($1) WHERE course_id=($2)`,
      [newCourseName.course_name, courseId],
    );
    return res.status(200).send({ message: "Course updated successfully" });
  } catch (error) {
    console.log(error.message);
    return res
      .status(400)
      .send({ message: "Failed to query", error: error.message });
  }
};

export const deleteCourse = async (req: Request, res: Response) => {
  let { courseId } = req.params;
  if (!courseId) {
    return res.status(400).send({ message: "No course id" });
  }
  try {
    await pool.query("UPDATE students SET course_id = NULL WHERE course_id = $1", [
      courseId,
    ]);

    await pool.query("DELETE FROM courses WHERE course_id = $1", [courseId]);
    return res.status(200).send({ message: "Course deleted successfully" });
  } catch (error) {
    console.log(error.message);
    return res
      .status(400)
      .send({ message: "Failed to query", error: error.message });
  }
};
