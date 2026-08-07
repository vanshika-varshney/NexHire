const pdfParse = require("pdf-parse");
const fs = require("fs");
const path = require("path");
const mammoth = require("mammoth");
const asyncHandler = require("express-async-handler");

const analyzeResumeAI = require("../services/openRouterService");
const Job = require("../models/job");

const extractTextFromResume = async (filePath, originalName) => {
  const ext = path.extname(originalName).toLowerCase();

  if (ext === ".pdf") {
    const pdfBuffer = fs.readFileSync(filePath);
    const parsed = await pdfParse(pdfBuffer);
    return parsed.text;
  }

  if (ext === ".docx") {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }

  if (ext === ".doc") {
    return "DOC files are not supported for text extraction in this setup.";
  }

  return "";
};

const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("Resume not uploaded");
  }

  res.status(200).json({
    success: true,
    message: "Resume uploaded successfully",
    filename: req.file.filename,
    path: req.file.path,
  });
});

const normalizeSkill = (skill = "") => String(skill).trim().toLowerCase();

const createJobDescription = (job) => {
  const parts = [
    job?.title,
    job?.company,
    job?.description,
    ...(job?.requirements || []),
    ...(job?.skills || []),
  ];

  return parts.filter(Boolean).join("\n");
};

const buildRecommendedJobs = (analysis, jobs = [], profileSkills = [], targetRole = "") => {
  const matchedSkillSet = new Set((analysis?.matchedSkills || []).map(normalizeSkill));
  const profileSkillSet = new Set((profileSkills || []).map(normalizeSkill));
  const preferredRole = String(targetRole || "").trim().toLowerCase();

  return jobs
    .map((job) => {
      const jobSkills = (job?.skills || [])
        .map(normalizeSkill)
        .filter(Boolean);

      const matchedSkills = jobSkills.filter((skill) => matchedSkillSet.has(skill));
      const profileMatches = jobSkills.filter(
        (skill) => profileSkillSet.has(skill) && !matchedSkillSet.has(skill)
      );

      const text = `${job.title || ""} ${job.company || ""} ${job.description || ""}`.toLowerCase();
      const roleMatchScore = preferredRole && text.includes(preferredRole) ? 1 : 0;

      const resumeSkillScore = jobSkills.length > 0 ? matchedSkills.length / jobSkills.length : 0;
      const profileSkillScore = jobSkills.length > 0
        ? (matchedSkills.length + profileMatches.length) / jobSkills.length
        : 0;

      const matchPercentage = Math.min(
        100,
        Math.round(resumeSkillScore * 65 + profileSkillScore * 25 + roleMatchScore * 10)
      );

      return {
        ...job,
        matchPercentage,
        matchedSkills,
        missingSkillsCount: Math.max(0, jobSkills.length - matchedSkills.length),
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage || a.title.localeCompare(b.title));
};

const analyzeResume = asyncHandler(async (req, res) => {
  const { targetRole, jobDescription, profileSkills = [] } = req.body;

  if (!req.file) {
    res.status(400);
    throw new Error("Resume not uploaded");
  }

  const resolvedTargetRole = String(targetRole || "").trim();
  let resolvedJobDescription = String(jobDescription || "").trim();
  let resolvedProfileSkills = [];

  if (typeof profileSkills === "string") {
    try {
      resolvedProfileSkills = JSON.parse(profileSkills);
    } catch {
      resolvedProfileSkills = String(profileSkills)
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);
    }
  } else if (Array.isArray(profileSkills)) {
    resolvedProfileSkills = profileSkills;
  }

  if (!resolvedTargetRole && !resolvedJobDescription) {
    res.status(400);
    throw new Error("Please provide a target role or job description before uploading a resume");
  }

  const resumeText = await extractTextFromResume(req.file.path, req.file.originalname);

  const result = await analyzeResumeAI(resumeText, resolvedTargetRole, resolvedJobDescription);
  const allJobs = await Job.find().lean();
  const recommendedJobs = buildRecommendedJobs(result, allJobs, resolvedProfileSkills, resolvedTargetRole);

  res.status(200).json({
    success: true,
    analysis: {
      ...result,
      recommendedJobs,
      targetRole: resolvedTargetRole || null,
    },
  });
});

module.exports = {
  uploadResume,
  analyzeResume,
};