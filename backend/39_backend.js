/*
 * 39 (Backend) - Express REST API for Student Management
 *
 * This is the BACKEND part of a full-stack app.
 * The FRONTEND (39_frontend.js) is a React component — see instructions below.
 *
 * HOW TO RUN THIS BACKEND:
 * 1. Open terminal in the "backend" folder
 * 2. Run: npm install
 * 3. Run: node 39_backend.js
 * 4. Server runs on http://localhost:3000
 *
 * TEST ROUTES (use Postman or Thunder Client):
 *   GET    http://localhost:3000/students       -> Get all students
 *   POST   http://localhost:3000/students       -> Add student (send JSON: { "name": "John", "branch": "CSE" })
 *   DELETE http://localhost:3000/students/1     -> Delete student by ID
 *
 * FOR THE FRONTEND (39_frontend.js):
 *   See the README.md for full setup steps using Vite + React.
 *
 * Dependencies: express, cors
 */

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// Sample Data
let students = [
  {
    id: 1,
    name: "Prajwal",
    branch: "IT"
  }
];


// GET Students
app.get("/students", (req, res) => {
  res.json(students);
});


// ADD Student
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    branch: req.body.branch
  };

  students.push(newStudent);

  res.json({
    message: "Student Added",
    student: newStudent
  });
});


// DELETE Student
app.delete("/students/:id", (req, res) => {
  students = students.filter(
    (s) => s.id != req.params.id
  );

  res.json({
    message: "Student Deleted"
  });
});


// Server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});