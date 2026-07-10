const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile,
    uploadResume
} = require("../controllers/authController");

router.get("/profile", authMiddleware, getProfile);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post(
    "/upload-resume",
    authMiddleware,
    upload.single("resume"),
    uploadResume
);

module.exports = router;