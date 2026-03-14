const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["student",  "teacher"], default: "student" },
  program: { type: String }, // optional for admin
  year: { type: String },
  resetOTP: String,
  resetOTPExpire: Date, // optional for admin
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
