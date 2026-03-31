import { analyzeRequestSchema } from "../src/lib/validators";

describe("analyzeRequestSchema", () => {
  it("accepts valid English query", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "Software Engineer",
      language: "en",
    });
    expect(result.success).toBe(true);
  });

  it("accepts valid Thai query", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "วิศวกรซอฟต์แวร์",
      language: "th",
    });
    expect(result.success).toBe(true);
  });

  it("defaults language to en", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "Marketing Manager",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.language).toBe("en");
    }
  });

  it("rejects empty query", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "",
      language: "en",
    });
    expect(result.success).toBe(false);
  });

  it("rejects query that is too short", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "A",
      language: "en",
    });
    expect(result.success).toBe(false);
  });

  it("rejects query that is too long", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "A".repeat(101),
      language: "en",
    });
    expect(result.success).toBe(false);
  });

  it("rejects query with script injection", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "<script>alert('xss')</script>",
      language: "en",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid language", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "Developer",
      language: "fr",
    });
    expect(result.success).toBe(false);
  });

  it("accepts query with common punctuation", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "Full-Stack Developer/Engineer, Sr.",
      language: "en",
    });
    expect(result.success).toBe(true);
  });

  it("accepts mixed Thai and English query", () => {
    const result = analyzeRequestSchema.safeParse({
      query: "Software Engineer ซอฟต์แวร์",
      language: "th",
    });
    expect(result.success).toBe(true);
  });
});
