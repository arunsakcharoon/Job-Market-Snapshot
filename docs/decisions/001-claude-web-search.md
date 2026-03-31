# ADR-001: Claude Web Search over Job Board APIs

## Status
Accepted

## Context
We need real-time Thai job market data. Options considered:
1. Web scraping (JobThai, JobsDB)
2. Official job board APIs (Adzuna, JSearch, LinkedIn)
3. Claude API with built-in web search tool

## Decision
Use Claude API with web search.

## Rationale
- **Cost**: Only requires Anthropic API key (~$0.03-0.08/report). No additional API subscriptions.
- **Simplicity**: No scraping infrastructure, no API key management for multiple services.
- **Reliability**: No scraper maintenance when sites change HTML structure.
- **Coverage**: Claude can search multiple sources in a single request.
- **Analysis**: Claude both gathers and analyzes data in one step, eliminating a separate analysis pipeline.

## Trade-offs
- Less structured data compared to official APIs
- Dependent on web search quality for Thai-language content
- Cannot guarantee specific sources are always searched
- Higher per-request latency (15-40s vs 1-2s for direct APIs)

## Consequences
- Must design UI for longer wait times (streaming + skeleton loading)
- Must validate Claude's JSON output robustly (it may vary in structure)
- Must use Thai-language search queries in the prompt for better coverage
