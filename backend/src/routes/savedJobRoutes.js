const express = require("express");
const authorize = require("../middleware/roleMiddleware");
const router = express.Router();

const {
  saveJob,
  getSavedJobs,
} = require("../controllers/savedJobController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, authorize("student"), saveJob);

router.get("/", authMiddleware, authorize("student"), getSavedJobs);

module.exports = router;