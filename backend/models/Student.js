const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },

  name: { type: String, required: true},
  mobile:  { type: String, required: true},
  dob:  { type: String, required: true},
  gender:  { type: String, required: true},
  pincode:  { type: String, required: true},
  district:  { type: String, required: true},
  state:  { type: String, required: true},
  country:  { type: String, required: true},
  profession:  { type: String, required: true},

  currentYear:  { type: String, required: true},
  graduationYear:  { type: String, required: true},
  college:  { type: String, required: true},
  studentId:  { type: String, required: true},
  higherEducation:  { type: String, required: true},
  degree:  { type: String, required: true}
});

module.exports = mongoose.model("Student", studentSchema);