const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const historyRoutes = require("./routes/historyRoutes.js");
const applicationRoutes = require("./routes/applicationRoutes.js");
const dashboardRoutes = require("./routes/dashboardRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const aiRoutes = require("./routes/aiRoutes");
const savedJobRoutes = require("./routes/savedJobRoutes");

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ai", aiRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/saved-jobs", savedJobRoutes);


app.get("/", (req, res) => {
    res.send("Welcome to NexHire Backend");
});

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: "NexHire Backend Running"
  });
});

module.exports = app;