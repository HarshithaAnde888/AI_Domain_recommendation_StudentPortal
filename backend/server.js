const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
//import OpenAI from "openai";
require("dotenv").config();
const askAI = require("./api");



/* -------------------- ROUTE IMPORTS -------------------- */
const studentRoutes = require("./routes/student");
const authRoutes = require("./routes/authRoute");
const domainRoutes = require("./routes/domainRoutes");
const recommendRoutes = require("./routes/recommendRoutes");
const adminRoutes = require("./routes/adminRoute");
const teacherProfileRoutes = require("./routes/teacherProfile");
const contentRoutes = require("./routes/contentRoute");
const domainSelectedRoutes =require("./routes/domainSelectedRoutes");

const app = express();

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors({
  origin: ["http://localhost:5173","http://localhost:5173"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

/* -------------------- ROUTES -------------------- */
app.use("/api/auth", authRoutes);
app.use("/api/domains", domainRoutes);
app.use("/api/recommend", recommendRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/teacher/profile", teacherProfileRoutes);
app.use("/api/content", contentRoutes);
console.log("domainSelectedRoutes:", domainSelectedRoutes);
app.use("/api/domain-selected", domainSelectedRoutes);
app.use("/api/progress", require("./routes/Progress"));
/* -------------------- DEFAULT ROUTES -------------------- */
app.get("/", (req, res) => {
  res.send("Career Guidance Portal Backend is running 🚀");
});

app.get("/api/auth/test", (req, res) => {
  res.send("Auth path is working!");
});
app.post("/chat", async (req, res) => {

  try {

    const userMessage = req.body.message;

    const reply = await askAI(userMessage);

    res.json({ reply });

  } catch (error) {

    console.error(error);

    res.status(500).json({ error: "AI request failed" });

  }

});



/* -------------------- DATABASE CONNECTION -------------------- */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

/* -------------------- SERVER START -------------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});