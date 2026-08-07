const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
} = require("../controllers/jobController");

const router = express.Router();
const authorize = require("../middleware/roleMiddleware");

router.post("/create", authMiddleware,authorize("recruiter"), createJob);
router.get("/", getAllJobs);
router.get("/:id", getSingleJob);
router.put("/:id", authMiddleware,authorize("recruiter"), updateJob);
router.delete("/:id", authMiddleware,authorize("recruiter"), deleteJob);
router.get("/my/jobs", authMiddleware, getRecruiterJobs);

module.exports = router;