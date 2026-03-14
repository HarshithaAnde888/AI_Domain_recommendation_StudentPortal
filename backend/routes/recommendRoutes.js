const express = require("express");
const router = express.Router();
const aiRecommend = require("../utils/aiRecommend");
const Domain = require("../models/Domain");

router.post("/", async (req, res) => {

  const { branch, interests, knownCourses } = req.body;

  const domains = await Domain.find();

  const result = await aiRecommend(
    { branch, interests, knownCourses },
    domains
  );

  res.json({ result });

});

module.exports = router;
