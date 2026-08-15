import { describe, expect, it } from "vitest";
import { applicationStem, localCoverLetter, localEmailDraft, localInterviewBrief, resumeToPlainText } from "./kit";
import { SAMPLE_AI_ENGINEER } from "./samples";
import { decodeSharePayload, encodeSharePayload } from "./share";

describe("application kit", () => {
  it("writes a cover letter from existing facts only", () => {
    const letter = localCoverLetter(SAMPLE_AI_ENGINEER, "zh", "深言科技", "AI 应用工程师", "需要 RAG 与评测");
    expect(letter).toContain("林知远");
    expect(letter).toContain("深言科技");
    expect(letter).toContain("向量AI工作室");
  });

  it("builds an email subject and interview brief", () => {
    expect(localEmailDraft(SAMPLE_AI_ENGINEER, "zh", "深言科技", "算法工程师")).toContain("主题：");
    expect(localInterviewBrief(SAMPLE_AI_ENGINEER, "zh")).toContain("90 秒");
  });

  it("exports plain text for job-board forms", () => {
    const text = resumeToPlainText(SAMPLE_AI_ENGINEER);
    expect(text).toContain("EXPERIENCE");
    expect(text).toContain("StudioRAG");
    expect(applicationStem(SAMPLE_AI_ENGINEER, "DeepSeek", "AI Engineer")).toContain("林知远");
  });

  it("round-trips a review-link payload", () => {
    const encoded = encodeSharePayload({
      resume: SAMPLE_AI_ENGINEER,
      targetCompany: "DeepSeek",
      coverLetter: "hello",
    });
    const decoded = decodeSharePayload(encoded);
    expect(decoded.resume.basics.name).toBe("林知远");
    expect(decoded.targetCompany).toBe("DeepSeek");
    expect(decoded.coverLetter).toBe("hello");
  });
});
