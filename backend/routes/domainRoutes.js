const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const domainController = require("../controllers/domainController");

/* PUBLIC – students & admins */
router.get("/", domainController.getDomains);
router.get("/:id", domainController.getDomainById);

/* ADMIN ONLY */
router.post(
  "/",
  authMiddleware,
  roleMiddleware,
  domainController.addDomain
);

module.exports = router;
