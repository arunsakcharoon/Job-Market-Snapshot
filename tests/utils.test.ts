import { formatTHB, extractJsonFromText, sanitizeErrorMessage } from "../src/lib/utils";

describe("formatTHB", () => {
  it("formats number with Thai locale", () => {
    expect(formatTHB(45000)).toBe("45,000");
  });

  it("returns N/A for zero", () => {
    expect(formatTHB(0)).toBe("N/A");
  });

  it("formats large numbers", () => {
    expect(formatTHB(150000)).toBe("150,000");
  });
});

describe("extractJsonFromText", () => {
  it("extracts JSON from markdown code fences", () => {
    const text = '```json\n{"key": "value"}\n```';
    expect(extractJsonFromText(text)).toBe('{"key": "value"}');
  });

  it("extracts JSON from plain code fences", () => {
    const text = '```\n{"key": "value"}\n```';
    expect(extractJsonFromText(text)).toBe('{"key": "value"}');
  });

  it("extracts JSON object from mixed text", () => {
    const text = 'Here is the result:\n{"key": "value"}\nEnd of result.';
    expect(extractJsonFromText(text)).toBe('{"key": "value"}');
  });

  it("returns trimmed text when no JSON found", () => {
    const text = "  no json here  ";
    expect(extractJsonFromText(text)).toBe("no json here");
  });
});

describe("sanitizeErrorMessage", () => {
  it("sanitizes Error objects", () => {
    const error = new Error("Failed with key sk-ant-abcdef1234567890abcdef");
    expect(sanitizeErrorMessage(error)).not.toContain("sk-ant");
    expect(sanitizeErrorMessage(error)).toContain("[REDACTED]");
  });

  it("returns generic message for non-Error objects", () => {
    expect(sanitizeErrorMessage("string error")).toBe("An unexpected error occurred");
    expect(sanitizeErrorMessage(null)).toBe("An unexpected error occurred");
  });
});
