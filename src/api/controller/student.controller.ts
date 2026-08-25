import { type Request, type Response } from "express";
import pool from "../../connectDB/connect.DB.js";

export const getAllStudents = async (req: Request, res: Response) => {
  let users;
  try {
    users = await pool.query("SELECT * FROM students");
  } catch (error) {
    console.log(error);
  }

  if (!users) {
    return res.status(400).send({ message: "No users found." });
  }
  return res
    .status(200)
    .send({ message: "Users found Successfully", userList: users.rows });
};

export const getStudentCourse = async (req: Request, res: Response) => {
  let users;
  try {
    users = await pool.query(
      "SELECT s.student_id, s.name, c.course_name FROM students as s JOIN courses as c ON s.course_id=c.course_id",
    );
  } catch (error) {
    console.log(error);
  }

  if (!users) {
    return res.status(400).send({ message: "No users found." });
  }
  return res
    .status(200)
    .send({ message: "Users found Successfully", userList: users.rows });
};

export const getStudentById = async (req: Request, res: Response) => {
  const { studentId } = req.params;

  if (!studentId) {
    return res.status(400).send({ message: "No student id" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM students WHERE student_id = $1",
      [studentId],
    );

    if (!result.rows[0]) {
      return res.status(400).send({ message: "Student not found" });
    }
    return res.status(200).send(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "Failed to query" });
  }
};

export const insertStudent = async (req: Request, res: Response) => {
  const { name, email, age, marks, course_id } = req.body;

  if (!name || !email || !age || !marks) {
    return res.status(400).send({
      message: "Name, email, age and marks are required",
    });
  }

  try {
    await pool.query(
      `INSERT INTO students (name, email, age, marks, course_id)
       VALUES ($1, $2, $3, $4, $5)`,
      [name, email, age, marks, course_id],
    );

    return res.status(200).send({
      message: "Student added successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "Failed to query" });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
  const { studentId } = req.params;
  let { name, email, age, marks, course_id } = req.body;

  if (!studentId) {
    return res.status(400).send({ message: "No student id" });
  }
  let student;
  try {
    student = await pool.query(`SELECT * FROM students WHERE student_id = $1`, [
      studentId,
    ]);
    if (!student.rows[0]) {
      return res.status(400).send({
        message: "Student not found",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "Failed to query" });
  }

  if (name === undefined) {
    name = student.rows[0].name;
  }

  if (email === undefined) {
    email = student.rows[0].email;
  }

  if (age === undefined) {
    age = student.rows[0].age;
  }

  if (marks === undefined) {
    marks = student.rows[0].marks;
  }

  if (course_id === undefined) {
    course_id = student.rows[0].course_id;
  }

  try {
    const result = await pool.query(
      `UPDATE students
       SET name = $1,
           email = $2,
           age = $3,
           marks = $4,
           course_id = $5
       WHERE student_id = $6`,
      [name, email, age, marks, course_id, studentId],
    );

    return res.status(200).send({
      message: "Student updated successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "Failed to query" });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  const { studentId } = req.params;

  if (!studentId) {
    return res.status(400).send({ message: "No student id" });
  }
  try {
    const result = await pool.query(
      "SELECT * FROM students WHERE student_id = $1",
      [studentId],
    );

    if (result.rowCount === 0) {
      return res.status(400).send({
        message: "Student not found",
      });
    }
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "Failed to query" });
  }

  try {
    await pool.query("DELETE FROM students WHERE student_id = $1", [studentId]);

    return res.status(200).send({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(400).send({ message: "Failed to query" });
  }
};
