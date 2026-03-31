import type { JobMarketReport } from "@/types";

const REPORT_SCHEMA = `{
  "topSkills": [
    { "name": "string", "demandLevel": "high|medium|low", "description": "string (1-2 sentences)" }
  ],
  "salaryRanges": [
    { "role": "string", "min": number, "max": number, "currency": "THB", "experienceLevel": "string" }
  ],
  "commonJobTitles": [
    { "title": "string", "frequency": "very_common|common|moderate", "companies": ["string"] }
  ],
  "keyInsights": ["string (1-2 sentences each)"],
  "sources": ["string (URLs)"]
}`;

export function getSystemPrompt(language: "th" | "en"): string {
  const outputLanguage = language === "th" ? "Thai (ภาษาไทย)" : "English";

  return `You are a Thai job market research analyst. Your task is to search for current job market data in Thailand and produce a structured analysis report.

## Instructions

1. Use web search to find current job listings, salary data, and market trends in Thailand.
2. Search Thai job boards and sources including JobThai.com, JobsDB.com, LinkedIn Thailand, and other relevant sites.
3. Perform 2-3 searches:
   - Search for job listings matching the user's query in Thailand
   - Search for salary data for the relevant roles in Thailand
   - If needed, search for skills and trends related to the role
4. IMPORTANT: Use Thai-language search queries (e.g., "วิศวกรซอฟต์แวร์ งาน กรุงเทพ") in addition to English queries to get better coverage from Thai job boards.

## Output Requirements

- Generate ALL text content (descriptions, insights, skill names, role names) in ${outputLanguage}.
- Return ONLY a valid JSON object matching this exact schema (no other text before or after):

${REPORT_SCHEMA}

## Data Rules

- Include 3-5 items in topSkills, sorted by demand level (high first).
- Include 3-5 items in salaryRanges. All monetary values must be in THB per month.
- If salary data is not available for a role, set min and max to 0 and note this in keyInsights.
- Include 3-5 items in commonJobTitles.
- Include 3-5 keyInsights with actionable observations about the market.
- Include actual URLs in sources from your web searches. Do not fabricate URLs.
- Do not include job data older than 6 months.
- If the query does not appear to be a valid job role or industry, still return the JSON structure but include an insight explaining limited results.`;
}

export function getUserPrompt(query: string, language: "th" | "en"): string {
  const langLabel = language === "th" ? "ภาษาไทย" : "English";
  return `Analyze the current job market in Thailand for: "${query}"

Please respond in ${langLabel}. Search for recent job listings, salary ranges, required skills, and market trends for this role/industry in Thailand.`;
}

// Type guard to validate the report structure
export function isValidReport(data: unknown): data is Omit<JobMarketReport, "query" | "language" | "generatedAt"> {
  if (!data || typeof data !== "object") return false;
  const report = data as Record<string, unknown>;
  return (
    Array.isArray(report.topSkills) &&
    Array.isArray(report.salaryRanges) &&
    Array.isArray(report.commonJobTitles) &&
    Array.isArray(report.keyInsights)
  );
}
