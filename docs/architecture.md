# Architecture

## System Design

```
Browser (React)
  |
  | POST /api/analyze { query, language }
  |
  v
Next.js API Route (src/app/api/analyze/route.ts)
  |
  |-- Rate Limiter (in-memory, per IP)
  |-- Input Validator (Zod schema)
  |
  v
Claude Client (src/lib/claude-client.ts)
  |
  | Anthropic SDK with web_search tool
  |
  v
Claude API (claude-sonnet-4-6)
  |
  |-- Web Search 1: Job listings (Thai + English queries)
  |-- Web Search 2: Salary data
  |-- Web Search 3: Skills & trends (if needed)
  |
  v
Structured JSON Report
  |
  | Streaming response (newline-delimited JSON)
  |
  v
Browser renders report cards
```

## Data Flow

1. User enters a job role/industry query and selects language (TH/EN)
2. Client sends POST to `/api/analyze` with streaming reader
3. API route validates input, checks rate limit
4. Claude client calls Anthropic API with web search enabled
5. Claude autonomously searches Thai job boards and synthesizes data
6. Response is parsed from JSON, validated, and streamed to client
7. Client updates UI progressively (status messages -> final report)

## Key Design Decisions

- **Stateless**: No database. Each request is independent. Simplifies deployment and eliminates stale data.
- **Streaming**: Bypasses Vercel free tier 10s timeout. Connection stays alive during Claude's web search (15-40s).
- **Bilingual prompting**: System prompt instructs Claude to use Thai search queries even for English reports, maximizing coverage on Thai job boards.

## Component Architecture

```
page.tsx (client component, state management)
  |-- SearchForm (query input + submit)
  |-- LanguageToggle (TH/EN switcher)
  |-- LoadingReport (skeleton + live status)
  |-- ErrorDisplay (error + retry)
  |-- ReportDisplay
        |-- SkillsCard
        |-- SalaryCard
        |-- JobTitlesCard
        |-- InsightsCard
```
