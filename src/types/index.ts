export interface AnalyzeRequest {
  query: string;
  language: "th" | "en";
}

export interface AnalyzeResponse {
  success: boolean;
  data?: JobMarketReport;
  error?: string;
}

export interface JobMarketReport {
  query: string;
  language: "th" | "en";
  generatedAt: string;
  topSkills: Skill[];
  salaryRanges: SalaryRange[];
  commonJobTitles: JobTitle[];
  keyInsights: string[];
  sources: string[];
}

export interface Skill {
  name: string;
  demandLevel: "high" | "medium" | "low";
  description: string;
}

export interface SalaryRange {
  role: string;
  min: number;
  max: number;
  currency: "THB";
  experienceLevel: string;
}

export interface JobTitle {
  title: string;
  frequency: "very_common" | "common" | "moderate";
  companies: string[];
}

export interface StreamEvent {
  type: "status" | "result" | "error";
  message?: string;
  data?: JobMarketReport;
}
