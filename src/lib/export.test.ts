import { describe, expect, it } from "vitest";
import { fileStem, resumeToMarkdown } from "./export";
import { SAMPLE_EN } from "./samples";

describe("export", () => {
  it("renders markdown with the core ATS sections", () => {
    const markdown = resumeToMarkdown(SAMPLE_EN);
    expect(markdown).toContain("# Alex Chen");
    expect(markdown).toContain("## Experience");
    expect(markdown).toContain("## Skills");
    expect(markdown).toContain("Vector AI Studio");
  });

  it("builds a safe download stem", () => {
    expect(fileStem(SAMPLE_EN)).toBe("Alex-Chen");
  });
});
