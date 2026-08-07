import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const analyzeResumeWithGemini = async (resumeText) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
You are an ATS Resume Analyzer.

Analyze this resume and return ONLY valid JSON.

Format:

{
  "atsScore": 85,
  "strengths": [
    "...",
    "..."
  ],
  "weaknesses": [
    "...",
    "..."
  ],
  "missingSkills": [
    "...",
    "..."
  ],
  "suggestions": [
    "...",
    "..."
  ]
}

Resume:

${resumeText}
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
};