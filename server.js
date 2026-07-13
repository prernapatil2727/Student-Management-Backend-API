const express = require("express");

const app = express();

app.use(express.json());

let students = [];

// GET API
app.get("/students", (req, res) => {
    res.json(students);
});

// POST API
app.post("/students", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and Email are required."
        });
    }

    const student = {
        id: students.length + 1,
        name,
        email
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully!",
        student
    });
});

const PORT = 3000;
// Home Route
app.get("/", (req, res) => {
    res.send("Backend API is Running!");
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});