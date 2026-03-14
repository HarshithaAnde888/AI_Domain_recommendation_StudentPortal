const express = require("express");
const router = express.Router();
const {
  requestTeacher,
  approveTeacher,
  rejectTeacher
} = require("../controllers/teacherRequestController");

// teacher sends request
router.post("/request", requestTeacher);

// admin actions
router.post("/approve/:id", approveTeacher);
router.delete("/reject/:id", rejectTeacher);

module.exports = router;
