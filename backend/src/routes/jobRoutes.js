const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");


const {
    createJob,
    getAllJobs,
    getSingleJob
} = require("../controllers/jobController");

router.post(
    "/create",
    authMiddleware,
    createJob
);

router.get("/", getAllJobs);
router.get("/:id", getSingleJob);

module.exports = router;