import Anthropic from "@anthropic-ai/sdk";
import { APP_CONFIG } from "@/config/constants";
import { getSystemPrompt, getUserPrompt, isValidReport } from "@/config/prompts";
import { extractJsonFromText, sanitizeErrorMessage } from "@/lib/utils";
import type { JobMarketReport, StreamEvent } from "@/types";

function getClient() {
  return new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
}

export async function analyzeJobMarket(
  query: string,
  language: "th" | "en",
  onEvent: (event: StreamEvent) => void
): Promise<JobMarketReport> {
  onEvent({
    type: "status",
    message: language === "th" ? "กำลังค้นหาข้อมูลตลาดงาน..." : "Searching job market data...",
  });

  try {
    const client = getClient();
    const response = await client.messages.create({
      model: APP_CONFIG.CLAUDE_MODEL,
      max_tokens: APP_CONFIG.MAX_TOKENS,
      system: getSystemPrompt(language),
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
          max_uses: APP_CONFIG.WEB_SEARCH_MAX_USES,
        },
      ],
      messages: [
        {
          role: "user",
          content: getUserPrompt(query, language),
        },
      ],
    });

    onEvent({
      type: "status",
      message: language === "th" ? "กำลังวิเคราะห์ผลลัพธ์..." : "Analyzing results...",
    });

    // Extract citations from web search results
    const citations: string[] = [];
    let textContent = "";

    for (const block of response.content) {
      if (block.type === "text") {
        textContent = block.text;
        // Extract citations from text block if present
        if ("citations" in block && Array.isArray(block.citations)) {
          for (const citation of block.citations) {
            if ("url" in citation && typeof citation.url === "string" && !citations.includes(citation.url)) {
              citations.push(citation.url);
            }
          }
        }
      }
    }

    if (!textContent) {
      throw new Error("No text response received from Claude");
    }

    // Parse the JSON response
    const jsonString = extractJsonFromText(textContent);
    let reportData: unknown;
    try {
      reportData = JSON.parse(jsonString);
    } catch {
      throw new Error("Failed to parse job market analysis response");
    }

    if (!isValidReport(reportData)) {
      throw new Error("Invalid report structure received");
    }

    // Merge citation URLs into sources
    const reportSources = Array.isArray(reportData.sources) ? reportData.sources : [];
    const allSources = [...new Set([...reportSources, ...citations])];

    const report: JobMarketReport = {
      ...reportData,
      query,
      language,
      generatedAt: new Date().toISOString(),
      sources: allSources,
    };

    onEvent({ type: "result", data: report });
    return report;
  } catch (error) {
    const message = sanitizeErrorMessage(error);

    if (error instanceof Anthropic.APIError) {
      if (error.status === 429) {
        throw new Error("Service is busy. Please try again in a moment.");
      }
      if (error.status === 401) {
        throw new Error("Service configuration error. Please contact support.");
      }
    }

    throw new Error(message);
  }
}
