const express = require('express');
const cors = require('cors');
const app = express();
const path = require('path');
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");

app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to NexHire Backend");
});

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: "NexHire Backend Running"
  });
});

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/api/auth", authRoutes);
module.exports = app;