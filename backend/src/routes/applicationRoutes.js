const express = require("express");

const {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus
} = require("../controllers/applicationcontroller");

const authMiddleware = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const router = express.Router();

router.get("/", authMiddleware, getMyApplications);
router.post("/:jobId", authMiddleware,authorize("student"), applyForJob);
router.get(
  "/job/:jobId",
  authMiddleware,
  authorize("recruiter"),
  getJobApplicants,
  updateApplicationStatus
);
router.put(
  "/:applicationId/status",
  authMiddleware,
  updateApplicationStatus
);

module.exports = router;