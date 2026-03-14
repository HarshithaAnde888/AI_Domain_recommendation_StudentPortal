const User = require("../models/User");
const TeacherRequest = require("../models/TeacherRequest");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

/* REGISTER */
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, program, year } = req.body;

    if (!name || !email || !password || !role)
      return res.status(400).json({ message: "All fields required" });

    const hashedPassword = await bcrypt.hash(password, 10);

    // STUDENT REGISTER DIRECTLY
    if (role === "student") {
      if (!program || !year)
        return res.status(400).json({ message: "Program & year required" });

      const existing = await User.findOne({ email });
      if (existing)
        return res.status(400).json({ message: "User already exists" });

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role,
        program,
        year
      });

      return res.status(201).json({
        message: "Student registered successfully",
        user
      });
    }

    // TEACHER REQUEST (NOT SAVED TO USERS)
    if (role === "teacher") {
      const existingRequest = await TeacherRequest.findOne({ email });
      if (existingRequest)
        return res.status(400).json({ message: "Request already sent" });

      await TeacherRequest.create({
        name,
        email,
        password: hashedPassword,
        role: "teacher"
      });

      return res.status(201).json({
        message: "Teacher request sent to admin"
      });
    }

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* LOGIN */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Please provide email and password" });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });
    if (user.role === "teacher") {
      const request = await TeacherRequest.findOne({ email });

      if (!request)
        return res.status(403).json({ message: "Teacher request not found" });

      if (request.status === "pending")
        return res.status(403).json({ message: "Your request is pending" });

      if (request.status === "rejected")
        return res.status(403).json({ message: "You are rejected, sorry" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// exports.forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;

//     const user = await User.findOne({ email });
//     if (!user)
//       return res.status(404).json({ message: "User not found" });

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     user.resetOTP = otp;
//     user.resetOTPExpire = Date.now() + 10 * 60 * 1000;
//     await user.save();

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL,
//         pass: process.env.EMAIL_PASS
//       }
//     });

//     await transporter.sendMail({
//       from: process.env.EMAIL,
//       to: email,
//       subject: "Password Reset OTP",
//       text: `Your OTP is ${otp}. Valid for 10 minutes.`
//     });

//     res.json({ message: "OTP sent to email" });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOTP = otp;
    user.resetOTPExpire = Date.now() + 10 * 60 * 1000;
    await user.save();

    // ✅ EMAIL SENDER
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS
      }
    });

    // ✅ SEND OTP TO USER EMAIL FROM DB
    await transporter.sendMail({
      from: process.env.EMAIL,
      to: user.email,
      subject: "Reset Password OTP",
      text: `Your OTP is ${otp}. Valid for 10 minutes.`
    });

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, password } = req.body;

    const user = await User.findOne({
      email,
      resetOTP: otp,
      resetOTPExpire: { $gt: Date.now() }
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired OTP" });
        user.password = await bcrypt.hash(password, 10);

   
    user.resetOTP = undefined;
    user.resetOTPExpire = undefined;

    await user.save();

    res.json({ message: "Password reset successful" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};