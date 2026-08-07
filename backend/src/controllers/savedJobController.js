const asyncHandler = require("express-async-handler");

const SavedJob = require("../models/savedJobs");

const saveJob = asyncHandler(async (req, res) => {
  const { jobId } = req.body;

  const alreadySaved = await SavedJob.findOne({
    student: req.user._id,
    job: jobId,
  });

  if (alreadySaved) {
    return res.status(400).json({
      success: false,
      message: "Job already saved",
    });
  }

  const saved = await SavedJob.create({
    student: req.user._id,
    job: jobId,
  });

  res.status(201).json(saved);
});

const getSavedJobs = asyncHandler(async (req, res) => {
  const jobs = await SavedJob.find({
    student: req.user._id,
  }).populate("job");

  res.json(jobs);
});

module.exports = {
  saveJob,
  getSavedJobs,
};