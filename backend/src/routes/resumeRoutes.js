const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  uploadResume,
  analyzeResume,
} = require("../controllers/resumeController");

router.post("/", upload.single("resume"), uploadResume);

router.post(
  "/analyze",
  upload.single("resume"),
  analyzeResume
);

module.exports = router;