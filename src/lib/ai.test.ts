import { describe, expect, it } from "vitest";
import { localSummary, localTailorAdvice, polishLine, runLocalAi } from "./ai";
import { SAMPLE_AI_ENGINEER } from "./samples";

describe("local AI engine", () => {
  it("writes a summary from structured facts", () => {
    const summary = localSummary(SAMPLE_AI_ENGINEER, "zh");
    expect(summary).toContain("AI 应用工程师");
    expect(summary).toContain("向量AI工作室");
  });

  it("strengthens weak bullets without dropping the original meaning", () => {
    expect(polishLine("负责知识库建设", "zh")).toContain("主导");
    expect(polishLine("helped build search", "en")).toMatch(/^Drove/i);
  });

  it("returns tailor advice from a JD", async () => {
    const result = await runLocalAi("tailor", SAMPLE_AI_ENGINEER, "zh", "需要 RAG 与 Kubernetes 经验");
    expect(result.text).toContain("覆盖");
    expect(localTailorAdvice(SAMPLE_AI_ENGINEER, "Kubernetes", "en")).toMatch(/ATS coverage/i);
  });
});
