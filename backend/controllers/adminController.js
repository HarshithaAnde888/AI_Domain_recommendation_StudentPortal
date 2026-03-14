const TeacherRequest = require("../models/TeacherRequest");
const User = require("../models/User");

// GET pending requests
exports.getTeacherRequests = async (req, res) => {
  try {
    const requests = await TeacherRequest.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// APPROVE teacher
// exports.approveTeacher = async (req, res) => {
//   try {
//     const request = await TeacherRequest.findById(req.params.id);

//     if (!request)
//       return res.status(404).json({ message: "Request not found" });

//     await User.create({
//       name: request.name,
//       email: request.email,
//       password: request.password,
//       role: "teacher"
//     });

//     request.status = "approved";
//     await request.save();

//     res.json({ message: "Teacher approved" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
exports.approveTeacher = async (req, res) => {
  try {
    const request = await TeacherRequest.findById(req.params.id);

    if (!request)
      return res.status(404).json({ message: "Request not found" });

    const exists = await User.findOne({ email: request.email });
    if (!exists) {
      await User.create({
        name: request.name,
        email: request.email,
        password: request.password,
        role: "teacher"
      });
    }

    request.status = "approved";
    await request.save();

    res.json({ message: "Teacher approved" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// REJECT teacher
exports.rejectTeacher = async (req, res) => {
  try {
    const request = await TeacherRequest.findById(req.params.id);

    if (!request)
      return res.status(404).json({ message: "Request not found" });

    request.status = "rejected";
    await request.save();

    res.json({ message: "Request rejected" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
