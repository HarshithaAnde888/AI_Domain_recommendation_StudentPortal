const express = require("express");
const router = express.Router();
const User = require("../models/User"); // Your User model
const {
  getTeacherRequests,
  approveTeacher,
  rejectTeacher
} = require("../controllers/adminController");
// GET all students
router.get("/students", async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password"); // exclude password
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});
router.get("/teacher-requests", getTeacherRequests);
router.post("/approve-teacher/:id", approveTeacher);
router.delete("/reject-teacher/:id", rejectTeacher);
module.exports = router;
