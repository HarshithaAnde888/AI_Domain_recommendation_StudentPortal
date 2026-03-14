const express = require("express");
const router = express.Router();
const TeacherProfile = require("../models/TeacherProfile");

// Get Profile
router.get("/:email", async (req, res) => {
  // try{
  // const profile = await TeacherProfile.findOne({ email: req.params.email });
  // if (!teacher) {
  //     return res.status(404).json({ message: "Teacher not found" });
  //   }
  // res.json(profile);
  // } catch (err) {
  //   res.status(500).json({ error: err.message });
  // }
  try {
    const email = decodeURIComponent(req.params.email);

    const teacher = await TeacherProfile.findOne({ email });

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json(teacher);

  } catch (err) {
    console.error("PROFILE FETCH ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

// Create or Update Profile
router.post("/", async (req, res) => {
  const profile = await TeacherProfile.findOneAndUpdate(
    { email: req.body.email },
    req.body,
    { upsert: true, new: true }
  );

  res.json(profile);
});

module.exports = router;