# Debugging API Issues

## Common Issues

### "Service configuration error"
**Cause**: Missing or invalid `ANTHROPIC_API_KEY`
**Fix**: Check `.env.local` has a valid key. On Vercel, check Environment Variables settings.

### "Rate limit exceeded"
**Cause**: Too many requests from the same IP (>10/min)
**Fix**: Wait for the window to reset (1 minute). The rate limiter is in-memory and per-instance, so redeployments reset it.

### "Failed to parse job market analysis response"
**Cause**: Claude returned non-JSON text instead of the expected JSON structure
**Fix**: Check the system prompt in `src/config/prompts.ts`. The JSON extraction utility (`extractJsonFromText`) handles markdown fences, but Claude may occasionally add prose.

### "Service is busy"
**Cause**: Anthropic API rate limit (429)
**Fix**: Wait and retry. Consider upgrading your Anthropic API plan for higher rate limits.

### Streaming timeout / incomplete response
**Cause**: Claude's web search took too long or the connection dropped
**Fix**: The client-side reader handles partial data gracefully. If this happens frequently, reduce `WEB_SEARCH_MAX_USES` in `src/config/constants.ts`.

## Monitoring

### Check API health
```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"query":"Software Engineer","language":"en"}'
```

### Check Anthropic API key
```bash
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "content-type: application/json" \
  -H "anthropic-version: 2023-06-01" \
  -d '{"model":"claude-sonnet-4-6-20250514","max_tokens":10,"messages":[{"role":"user","content":"hi"}]}'
```
