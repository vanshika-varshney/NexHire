const express = require("express");

const router = express.Router();

const {
  studentDashboard,
  recruiterDashboard,
} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/student", authMiddleware, studentDashboard);

router.get("/recruiter", authMiddleware, recruiterDashboard);

module.exports = router;