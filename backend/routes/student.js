const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile
} = require("../controllers/studentController");

// GET PROFILE
router.get("/profile/:email", getProfile);

// UPDATE PROFILE
router.put("/profile/:email", updateProfile);

module.exports = router;