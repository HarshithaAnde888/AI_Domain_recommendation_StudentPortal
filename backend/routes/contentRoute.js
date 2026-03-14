const express = require("express");
const router = express.Router();
const multer = require("multer");
const Content = require("../models/Content");
const path = require("path");

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.mimetype.startsWith("video")) {
      cb(null, "uploads/videos");
    } else if (file.mimetype.startsWith("image")) {
      cb(null, "uploads/thumbnails");
    } else {
      cb(null, "uploads/pdfs");
    }
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload content
router.post(
  "/upload",
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
    { name: "pdf", maxCount: 1 }
  ]),
  async (req, res) => {
    try {

      if (!req.files || !req.files.video) {
        return res.status(400).json({ message: "Video file is required" });
      }

      const newContent = new Content({
        teacherEmail: req.body.teacherEmail,
        domain: req.body.domain,
        week: req.body.week,
        day: req.body.day,
        title: req.body.title,
        video: req.files.video[0].path,
        thumbnail: req.files.thumbnail
          ? req.files.thumbnail[0].path
          : "",
        pdf: req.files.pdf
          ? req.files.pdf[0].path
          : ""
      });

      await newContent.save();

      res.json({ message: "Content uploaded successfully" });

    } catch (err) {
      console.error("UPLOAD ERROR:", err);
      res.status(500).json({ error: err.message });
    }
  }
);
router.get("/by-domain/:domain", async (req, res) => {
  try {
    const domain = req.params.domain;

    const contents = await Content.find({
      domain: { $regex: new RegExp(`^${domain}$`, "i") }
    }).sort({ week: 1, day: 1 });

    if (!contents.length) {
      return res.status(404).json({ message: "No content found" });
    }

    res.json(contents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;