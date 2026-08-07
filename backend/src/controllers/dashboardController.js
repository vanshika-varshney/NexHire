const asyncHandler = require("express-async-handler");

const Application = require("../models/Application");
const Job = require("../models/job");

const studentDashboard = asyncHandler(async (req, res) => {
  const appliedJobs = await Application.countDocuments({
    student: req.user._id,
  });

  res.json({
    success: true,
    appliedJobs,
  });
});

const recruiterDashboard = asyncHandler(async (req, res) => {
  const totalJobs = await Job.countDocuments({
    recruiter: req.user._id,
  });

  const applications = await Application.countDocuments();

  res.json({
    success: true,
    totalJobs,
    applications,
  });
});

module.exports = {
  studentDashboard,
  recruiterDashboard,
};