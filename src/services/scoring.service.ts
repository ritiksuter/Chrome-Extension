// import type { AnalysisResult } from "../types/analysis.types";

export const calculateOverallScore = (
  skillScore: number,
  experienceScore: number,
  projectScore: number,
  keywordScore: number
): number => {
  const score =
    skillScore * 0.4 +
    experienceScore * 0.3 +
    projectScore * 0.2 +
    keywordScore * 0.1;

  return Math.round(score);
};
