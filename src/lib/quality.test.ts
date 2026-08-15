import { describe, expect, it } from "vitest";
import { SAMPLE_AI_ENGINEER } from "./samples";
import { buildQualityReport, estimatePageCount, quantifiedRatio } from "./quality";
import { EMPTY_RESUME } from "./types";

describe("quality checklist", () => {
  it("scores a complete studio sample much higher than an empty draft", () => {
    const ready = buildQualityReport(SAMPLE_AI_ENGINEER, "zh");
    const empty = buildQualityReport(EMPTY_RESUME, "zh");
    expect(ready.score).toBeGreaterThan(empty.score);
    expect(ready.checks.find((item) => item.id === "metrics")?.ok).toBe(true);
    expect(empty.passed).toBeLessThan(3);
  });

  it("estimates a one-page sample", () => {
    expect(estimatePageCount(SAMPLE_AI_ENGINEER)).toBe(1);
    expect(quantifiedRatio(SAMPLE_AI_ENGINEER)).toBeGreaterThan(0.4);
  });
});
