const TeacherRequest = require("../models/TeacherRequest");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

/* TEACHER REQUEST */
exports.requestTeacher = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await TeacherRequest.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Request already sent" });

    const hashedPassword = await bcrypt.hash(password, 10);

    await TeacherRequest.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({ message: "Teacher request sent successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ADMIN APPROVE */
exports.approveTeacher = async (req, res) => {
  try {
    const request = await TeacherRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    // create actual user
    await User.create({
      name: request.name,
      email: request.email,
      password: request.password,
      role: "teacher"
    });

    request.status = "approved";
    await request.save();

    res.json({ message: "Teacher approved successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ADMIN REJECT */
exports.rejectTeacher = async (req, res) => {
  try {
    await TeacherRequest.findByIdAndDelete(req.params.id);
    res.json({ message: "Teacher request rejected" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
