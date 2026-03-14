const router = require("express").Router();
const authController = require("../controllers/authControllers");
const teacherRequestController = require("../controllers/teacherRequestController");

// REGISTER
router.post("/register", authController.register);

// LOGIN
router.post("/login", authController.login);
router.post("/teacher-requests", teacherRequestController.requestTeacher);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);
module.exports = router;
