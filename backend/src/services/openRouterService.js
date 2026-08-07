const axios = require("axios");

const normalizeText = (value = "") => (value || "").toLowerCase();

const extractRequiredSkills = (jobDescription = "") => {
  const lowerJob = normalizeText(jobDescription);
  const jobKeywords = lowerJob.split(/[^a-z0-9]+/).filter(Boolean);

  const skillKeywords = [
    "react",
    "node",
    "javascript",
    "typescript",
    "python",
    "java",
    "sql",
    "mongodb",
    "postgres",
    "aws",
    "docker",
    "kubernetes",
    "figma",
    "tailwind",
    "express",
    "api",
    "git",
  ];

  return [...new Set(jobKeywords.filter((keyword) => skillKeywords.includes(keyword)))];
};

const calculateResumeAnalysis = (resumeText, jobDescription) => {
  const lowerResume = normalizeText(resumeText);
  const requiredSkills = extractRequiredSkills(jobDescription);

  const matchedSkills = requiredSkills.filter((skill) => lowerResume.includes(skill));
  const missingSkills = requiredSkills.filter((skill) => !matchedSkills.includes(skill));

  const skillMatchRatio = requiredSkills.length > 0 ? matchedSkills.length / requiredSkills.length : 0;

  const score = Math.round(
    skillMatchRatio * 60 +
      (lowerResume.includes("project") || lowerResume.includes("experience") ? 15 : 0) +
      (lowerResume.includes("education") || lowerResume.includes("btech") || lowerResume.includes("degree") ? 10 : 0) +
      (lowerResume.includes("format") || lowerResume.includes("resume") ? 5 : 0) +
      (lowerResume.includes("experience") ? 10 : 0)
  );

  const atsScore = Math.min(100, Math.max(0, score));

  const strengths = [];
  if (matchedSkills.length > 0) {
    strengths.push(`You match important skills such as ${matchedSkills.slice(0, 4).join(", ")}.`);
  }
  if (lowerResume.includes("project") || lowerResume.includes("experience")) {
    strengths.push("Your resume shows project or experience details that demonstrate practical exposure.");
  }
  if (lowerResume.includes("education") || lowerResume.includes("btech") || lowerResume.includes("degree")) {
    strengths.push("Your education background is clearly presented.");
  }

  const suggestions = [];
  if (missingSkills.length > 0) {
    suggestions.push(`Add more evidence for these role-relevant skills: ${missingSkills.slice(0, 5).join(", ")}.`);
  }
  suggestions.push("Include measurable achievements and project outcomes to strengthen your resume.");
  suggestions.push("Tailor your summary and skills section to the target role for better ATS matching.");

  return {
    atsScore,
    matchedSkills,
    missingSkills,
    strengths,
    suggestions,
  };
};

const extractJsonFromText = (text) => {
  if (!text) {
    throw new Error("Empty response from AI model");
  }

  const trimmed = text.trim();

  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;

  try {
    return JSON.parse(candidate);
  } catch (error) {
    const firstBrace = candidate.indexOf("{");
    const lastBrace = candidate.lastIndexOf("}");

    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
    }

    throw new Error("AI model did not return valid JSON");
  }
};

const analyzeResume = async (resumeText, targetRole, jobDescription) => {
  const promptContext = [
    targetRole ? `Target role: ${targetRole}` : null,
    jobDescription ? `Job description:
${jobDescription}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  const baseAnalysis = calculateResumeAnalysis(resumeText, jobDescription);
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL;

  if (!apiKey || !model) {
    return baseAnalysis;
  }

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model,
        messages: [
          {
            role: "system",
            content: `
You are a professional ATS Resume Analyzer.

Your task is to evaluate a resume against the provided target role or job description and give practical strengths and suggestions.

Rules:
- Do not generate ATS score.
- Do not invent missing skills.
- Missing skills should only come from the job description when one is available.
- Strengths must come from the resume only.
- Suggestions should be practical and concise.

Return ONLY JSON.

{
  "strengths": [],
  "suggestions": []
}
`
          },
          {
            role: "user",
            content: `${promptContext}

Resume:
${resumeText}`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "NexHire",
        }
      }
    );

    const content = response.data?.choices?.[0]?.message?.content;
    const parsed = extractJsonFromText(content);

    return {
      ...baseAnalysis,
      strengths: parsed.strengths || baseAnalysis.strengths,
      suggestions: parsed.suggestions || baseAnalysis.suggestions,
    };
  } catch (err) {
    console.log(err.response?.data || err.message);
    return baseAnalysis;
  }
};

module.exports = analyzeResume;
module.exports.extractJsonFromText = extractJsonFromText;
module.exports.calculateResumeAnalysis = calculateResumeAnalysis;
