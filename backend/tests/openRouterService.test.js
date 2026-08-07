const test = require("node:test");
const assert = require("node:assert/strict");
const { extractJsonFromText, calculateResumeAnalysis } = require("../src/services/openRouterService");

test("extractJsonFromText parses fenced JSON content", () => {
  const input = `\`\`\`json
{
  "atsScore": 85,
  "missingSkills": ["React"],
  "strengths": ["Clear structure"],
  "suggestions": ["Add more project details"]
}
\`\`\``;

  assert.deepStrictEqual(extractJsonFromText(input), {
    atsScore: 85,
    missingSkills: ["React"],
    strengths: ["Clear structure"],
    suggestions: ["Add more project details"],
  });
});

test("calculateResumeAnalysis produces deterministic ATS scoring", () => {
  const result = calculateResumeAnalysis(
    "I built React and Node.js apps with MongoDB and Express, and I have a B.Tech degree and internship experience.",
    "We need a React developer with Node.js, Express, MongoDB, SQL, and AWS experience."
  );

  assert.equal(result.atsScore, 75);
  assert.deepStrictEqual(result.matchedSkills, ["react", "node", "express", "mongodb"]);
  assert.deepStrictEqual(result.missingSkills, ["sql", "aws"]);
  assert.ok(result.strengths.length > 0);
  assert.ok(result.suggestions.length > 0);
});
