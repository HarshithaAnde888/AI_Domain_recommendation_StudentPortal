const mongoose = require("mongoose");

const teacherRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed
  role: { type: String, default: "teacher" },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },
  resetOTP: String,
resetOTPExpire: Date,
}, { timestamps: true });

module.exports = mongoose.model("TeacherRequest", teacherRequestSchema);
