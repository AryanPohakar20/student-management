const Student = require("../models/Student");

exports.getStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.type && req.query.type !== "all") {
      filter.type = req.query.type;
    }
    const students = await Student.find(filter);
    res.json(students);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch students", error: error.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    if (!req.body.id) {
      const lastStudent = await Student.findOne().sort({ id: -1 });
      req.body.id = lastStudent && typeof lastStudent.id === "number" ? lastStudent.id + 1 : 1;
    }
    const student = new Student(req.body);
    const savedStudent = await student.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Failed to create student", error: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(updatedStudent);
  } catch (error) {
    res
      .status(400)
      .json({ message: "Failed to update student", error: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to delete student", error: error.message });
  }
};
