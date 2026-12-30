// Learn :
// Take Static APIs (Routes) before Dynamic APIs (Routes)

const express = require("express");
const StudentData = require("./studentData.json");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello From Server.");
});

app.get("/students", (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: StudentData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error ",
    });
  }
});

app.get("/student/avg", (req, res) => {
  try {
    const totalStudent = StudentData.length;
    const totalMarks = StudentData.reduce((sum, student) => {
      return sum + student.marks;
    }, 0);
    const avg = totalStudent ? totalMarks / totalStudent : 0;

    res.status(200).json({
      success: true,
      totalStudent,
      averageMarks: avg.toFixed(2),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error ",
    });
  }
});

app.get("/student/:id", (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Student ID",
      });
    }

    const data = StudentData.find((itm) => {
      return itm.id === id;
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error ",
    });
  }
});

app.post("/student", (req, res) => {
  try {
    const newData = req.body;
    StudentData.push(newData);

    fs.writeFileSync(
      "./StudentData.json",
      JSON.stringify(StudentData, null, 2),
    );

    res.status(201).json({
      success: true,
      data: StudentData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error ",
    });
  }
});

app.put("/student/:id", (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = StudentData.find((itm) => {
      return itm.id === id;
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Student Not Found",
      });
    }

    data.course = req.body.course;

    fs.writeFileSync(
      "./StudentData.json",
      JSON.stringify(StudentData, null, 2),
    );

    return res.status(200).json({
      success: true,
      message: "Student Data Updated",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error ",
    });
  }
});

app.listen(3000, () => {
  console.log(`server running on port : 3000`);
});
