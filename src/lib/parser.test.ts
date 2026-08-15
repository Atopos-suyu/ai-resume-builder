import { describe, expect, it } from "vitest";
import { resumeToMarkdown } from "./export";
import { parseResumeText, parserCoverage } from "./parser";
import { SAMPLE_FULLSTACK } from "./samples";
import { parseResumeJson } from "./schema";

describe("resume parser", () => {
  it("round-trips JSON Resume-like documents", () => {
    const parsed = parseResumeJson(JSON.parse(JSON.stringify(SAMPLE_FULLSTACK)));
    expect(parsed.basics.name).toBe("苏晚晴");
    expect(parsed.work[0]?.company).toBe("向量AI工作室");
  });

  it("extracts profile fields from markdown text", () => {
    const parsed = parseResumeText(resumeToMarkdown(SAMPLE_FULLSTACK));
    expect(parsed.basics.name).toBe("苏晚晴");
    expect(parsed.basics.email).toContain("@");
    expect(parsed.work.length).toBeGreaterThan(0);
    expect(parserCoverage(resumeToMarkdown(SAMPLE_FULLSTACK), parsed)).toBeGreaterThan(40);
  });

  it("rejects clearly invalid JSON", () => {
    expect(() => parseResumeJson({ hello: "world" })).toThrow();
  });
});
