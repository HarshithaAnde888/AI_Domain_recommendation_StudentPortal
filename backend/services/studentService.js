const Student = require("../models/Student");
exports.getStudentProfile = async (email) => {
  return await Student.findOne({ email });
};
exports.updateStudentProfile = async (email, data) => {
  return await Student.findOneAndUpdate(
    { email },
    data,
    { new: true, upsert: true }
  );
};