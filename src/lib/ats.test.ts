import { describe, expect, it } from "vitest";
import { SAMPLE_AI_ENGINEER } from "./samples";
import { extractKeywords, flattenResumeText, scoreResumeAgainstJob } from "./ats";

describe("ATS scoring", () => {
  it("extracts weighted technical keywords from a JD", () => {
    const keywords = extractKeywords(
      "We need a Python engineer with RAG, Agent, and pgvector experience. Strong evaluation skills required.",
    );
    expect(keywords).toEqual(expect.arrayContaining(["python", "rag", "agent", "pgvector"]));
  });

  it("scores a matching studio resume higher than an empty one", () => {
    const jd = "招聘 AI 应用工程师，要求熟悉 RAG、Agent、评测、Python 与 pgvector。";
    const matched = scoreResumeAgainstJob(SAMPLE_AI_ENGINEER, jd, "zh");
    const empty = scoreResumeAgainstJob(
      {
        ...SAMPLE_AI_ENGINEER,
        basics: { ...SAMPLE_AI_ENGINEER.basics, name: "", headline: "", summary: "", email: "", phone: "" },
        work: [],
        projects: [],
        skills: [],
        education: [],
      },
      jd,
      "zh",
    );
    expect(matched.score).toBeGreaterThan(empty.score);
    expect(matched.matched).toEqual(expect.arrayContaining(["rag", "agent"]));
    expect(matched.completeness).toBeGreaterThan(70);
  });

  it("flattens resume text for matching", () => {
    expect(flattenResumeText(SAMPLE_AI_ENGINEER)).toContain("向量AI工作室");
    expect(flattenResumeText(SAMPLE_AI_ENGINEER)).toContain("RAG");
  });
});
