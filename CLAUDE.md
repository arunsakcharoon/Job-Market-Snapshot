# CLAUDE.md - Job Market Snapshot

## Project Overview
AI-powered Thai job market analysis tool. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Claude API with web search.

## Architecture
- See [system_prompt.md](system_prompt.md) for the AI agent's behavior and constraints
- See [PRODUCT_FEATURES.md](PRODUCT_FEATURES.md) for user-facing feature descriptions
- See [docs/architecture.md](docs/architecture.md) for system design

## Key Commands
```bash
# Use node directly due to & in directory path
node node_modules/next/dist/bin/next dev    # Development server
node node_modules/next/dist/bin/next build  # Production build
```

## Project Structure
```
src/
  app/              # Next.js App Router (pages + API routes)
  components/       # React UI components
  config/           # Prompts and constants
  lib/              # Core libraries (Claude client, validators, utils)
  types/            # TypeScript interfaces
tests/              # Test files
docs/               # Architecture, ADRs, runbooks
```

## Conventions
- TypeScript strict mode
- Tailwind CSS for all styling (no CSS modules)
- Zod for runtime validation
- All monetary values in THB per month
- Bilingual support: all UI text in `src/config/constants.ts` under `UI_TEXT`
- System prompt source of truth: `system_prompt.md`, imported via `src/config/prompts.ts`

## Environment Variables
- `ANTHROPIC_API_KEY` — Required. Set in `.env.local` (never commit)

## API
- `POST /api/analyze` — Streaming endpoint. Body: `{ query: string, language: "th" | "en" }`
- Returns newline-delimited JSON events: `status`, `result`, `error`
