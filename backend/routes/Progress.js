const express = require("express");
const router = express.Router();
const Progress = require("../models/Progress");
const Content = require("../models/Content");
const User = require("../models/User");
const DomainSelected = require("../models/DomainSelected");

// Mark lesson complete
router.post("/complete", async (req, res) => {
  const { userId, lessonId, domain } = req.body;

  let progress = await Progress.findOne({ userId, domain });

  if (!progress) {
    progress = new Progress({
      userId,
      domain,
      completedLessons: [lessonId],
    });
  } else {
    if (!progress.completedLessons.includes(lessonId)) {
      progress.completedLessons.push(lessonId);
    }
  }

  await progress.save();
  res.json(progress);
});
// ✅ FIRST — Teacher Route
router.get("/teacher/:domain", async (req, res) => {
  try {
    const domain = decodeURIComponent(req.params.domain);

    const totalLessons = await Content.countDocuments({ domain });

    const selectedStudents = await DomainSelected.find({
      domainName: domain,
    });

    const progressRecords = await Progress.find({ domain });

    const result = [];

    for (let entry of selectedStudents) {
      const student = await User.findOne({
        email: entry.studentEmail,
        role: "student",
      });

      if (!student) continue;

      const studentProgress = progressRecords.find(
        (p) => p.userId.toString() === student._id.toString()
      );

      const completedCount = studentProgress
        ? studentProgress.completedLessons.length
        : 0;

      result.push({
        name: student.name,
        email: student.email,
        completedCount,
        totalLessons,
        percent:
          totalLessons > 0
            ? Math.round((completedCount / totalLessons) * 100)
            : 0,
      });
    }

    res.json(result);
  } catch (err) {
    console.error("Teacher Progress Error:", err);
    res.status(500).json({ message: err.message });
  }
});


// ✅ AFTER THAT — Student Route
router.get("/student/:userId/:domain", async (req, res) => {
  const { userId, domain } = req.params;

  const progress = await Progress.findOne({ userId, domain });

  if (!progress) {
    return res.json({ completedLessons: [] });
  }

  res.json(progress);
});

module.exports = router;