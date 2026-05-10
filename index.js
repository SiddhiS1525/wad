const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model("Student", studentSchema);

app.post("/student", async (req, res) => {

    const newStudent = new Student(req.body);

    await newStudent.save();

    res.send("Student Added");

});

app.get("/student", async (req, res) => {

    const students = await Student.find();

    res.json(students);

});

app.put("/student/:id", async (req, res) => {

    await Student.findByIdAndUpdate(
        req.params.id,
        req.body
    );

    res.send("Student Updated");

});

app.delete("/student/:id", async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.send("Student Deleted");

});

app.listen(3000, () => {
    console.log("Server Running");
});