const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let students = [
  { id: 1, name: "Alice Mukamana", email: "alice@example.com", course: "Information Technology" },
  { id: 2, name: "David Niyonzima", email: "david@example.com", course: "Networking" }
];
let nextId = 3;

// Get all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// Add a student
app.post("/api/students", (req, res) => {
  const { name, email, course } = req.body;

  if (!name || !email || !course) {
    return res.status(400).json({ message: "Name, email and course are required." });
  }

  const student = { id: nextId++, name: name.trim(), email: email.trim(), course: course.trim() };
  students.push(student);
  res.status(201).json(student);
});

// Delete a student
app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const existingStudent = students.find(student => student.id === id);

  if (!existingStudent) {
    return res.status(404).json({ message: "Student not found." });
  }

  students = students.filter(student => student.id !== id);
  res.json({ message: "Student deleted successfully." });
});

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Student Management System running on port ${PORT}`);
  });
}

module.exports = app;
