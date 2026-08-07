const asyncHandler = require("express-async-handler");

const analyzeResume = asyncHandler(async (req, res) => {
  const { skills = "" } = req.body;

  const requiredSkills = [
    "javascript",
    "react",
    "node",
    "mongodb",
    "express",
    "sql",
    "python",
    "java",
    "c++",
    "git",
  ];

  const input = skills.toLowerCase();

  const matched = requiredSkills.filter(skill =>
    input.includes(skill)
  );

  const score = Math.min(
    100,
    Math.round((matched.length / requiredSkills.length) * 100)
  );

  res.json({
    success: true,
    score,
    matchedSkills: matched,
    missingSkills: requiredSkills.filter(
      skill => !matched.includes(skill)
    ),
    suggestion:
      score >= 80
        ? "Excellent resume."
        : "Improve missing technical skills.",
  });
});

module.exports = {
  analyzeResume,
};