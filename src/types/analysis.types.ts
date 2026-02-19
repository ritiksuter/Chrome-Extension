export interface SkillAnalysis {
  matched: string[];
  missing: string[];
  partial: string[];
}

export interface AnalysisResult {
  skills: SkillAnalysis;
  experienceScore: number;
  projectScore: number;
  keywordScore: number;
  overallScore: number;
  suggestions: string[];
}
