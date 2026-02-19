import axios from "axios";
import type { AnalysisResult } from "../types/analysis.types";
import { calculateOverallScore } from "./scoring.service";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const analyzeJDAndResume = async (
  jobDescription: string,
  resumeText: string
): Promise<AnalysisResult> => {
  const prompt = `
You are an ATS system.

Compare the following Job Description and Resume.

Return ONLY valid JSON in this exact structure:
{
  "skills": {
    "matched": [],
    "missing": [],
    "partial": []
  },
  "experienceScore": number,
  "projectScore": number,
  "keywordScore": number,
  "suggestions": []
}

Job Description:
${jobDescription}

Resume:
${resumeText}
`;

  const response = await axios.post(
    `${GEMINI_API_URL}?key=${API_KEY}`,
    {
      contents: [{ parts: [{ text: prompt }] }]
    }
  );

  const rawText =
    response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!rawText) {
    throw new Error("Empty AI response");
  }

  // 🔒 SAFE JSON EXTRACTION
  const jsonStart = rawText.indexOf("{");
  const jsonEnd = rawText.lastIndexOf("}") + 1;

  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("Invalid JSON format from AI");
  }

  const parsed = JSON.parse(rawText.slice(jsonStart, jsonEnd));

  const skillScore =
    (parsed.skills.matched.length /
      (parsed.skills.matched.length +
        parsed.skills.missing.length +
        parsed.skills.partial.length || 1)) *
    100;

  const overallScore = calculateOverallScore(
    skillScore,
    parsed.experienceScore,
    parsed.projectScore,
    parsed.keywordScore
  );

  return {
    ...parsed,
    overallScore
  };
};
