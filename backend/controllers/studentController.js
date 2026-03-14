const Student = require("../models/Student");

exports.getProfile = async (req, res) => {
  const { email } = req.params;

  const student = await Student.findOne({ email });

  if (!student) return res.json(null);

  res.json(student);
};

exports.updateProfile = async (req, res) => {
  const { email } = req.params;

  const student = await Student.findOneAndUpdate(
    { email },
    req.body,
    { new: true, upsert: true }
  );

  res.json(student);
};