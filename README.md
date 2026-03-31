# Job Market Snapshot

AI-powered Thai job market analysis tool for HR professionals and job seekers.

## Features

- Search trending job openings in Thailand by role or industry
- View top 3-5 in-demand skills with demand levels
- See salary ranges in THB by experience level
- Get AI-generated market insights
- Bilingual support (Thai / English)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI**: Claude API (Anthropic SDK) with web search
- **Validation**: Zod
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- Anthropic API key ([get one here](https://console.anthropic.com))

### Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create environment file:
   ```bash
   cp .env.example .env.local
   ```
4. Add your API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_key_here
   ```
5. Start the development server:
   ```bash
   node node_modules/next/dist/bin/next dev
   ```
6. Open [http://localhost:3000](http://localhost:3000)

## API

### POST /api/analyze

Streaming endpoint that analyzes the job market for a given query.

**Request:**
```json
{
  "query": "Software Engineer",
  "language": "en"
}
```

**Response** (newline-delimited JSON stream):
```
{"type":"status","message":"Searching job market data..."}
{"type":"status","message":"Analyzing results..."}
{"type":"result","data":{...JobMarketReport...}}
```

## Deployment

Deploy to Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Set `ANTHROPIC_API_KEY` environment variable
4. Deploy

## Cost

Each report costs approximately $0.03-0.08 in Claude API usage (Sonnet model + web search).

## License

ISC
