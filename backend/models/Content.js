const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema({
  teacherEmail: { type: String, required: true },
  domain: { type: String, required: true },
  week: { type: Number, required: true },
  day: { type: Number, required: true },
  title: { type: String, required: true },
  video: { type: String, required: true },
  thumbnail: String,
  pdf: String
}, { timestamps: true });

module.exports = mongoose.model("Content", contentSchema);