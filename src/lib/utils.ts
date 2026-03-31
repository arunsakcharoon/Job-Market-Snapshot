export function formatTHB(amount: number): string {
  if (amount === 0) return "N/A";
  return new Intl.NumberFormat("th-TH").format(amount);
}

export function formatDate(iso: string, language: "th" | "en"): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat(language === "th" ? "th-TH" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function extractJsonFromText(text: string): string {
  // Try to extract JSON from markdown code fences
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) return fenceMatch[1].trim();

  // Try to find a JSON object directly
  const braceStart = text.indexOf("{");
  const braceEnd = text.lastIndexOf("}");
  if (braceStart !== -1 && braceEnd > braceStart) {
    return text.slice(braceStart, braceEnd + 1);
  }

  return text.trim();
}

export function sanitizeErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    const message = error.message;
    // Strip anything that looks like an API key
    return message.replace(/sk-[a-zA-Z0-9-_]{20,}/g, "[REDACTED]");
  }
  return "An unexpected error occurred";
}
