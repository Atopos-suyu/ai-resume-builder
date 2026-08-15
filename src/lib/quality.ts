import type { Locale, QualityReport, Resume } from "./types";

const NUMBER = /\d/;

export function estimatePageCount(resume: Resume): number {
  const text = [
    resume.basics.summary,
    ...resume.work.flatMap((item) => [item.title, item.company, ...item.highlights]),
    ...resume.projects.flatMap((item) => [item.name, ...item.highlights]),
    ...resume.education.map((item) => `${item.school}${item.details}`),
    ...resume.skills.flatMap((group) => group.keywords),
  ]
    .filter(Boolean)
    .join("\n");
  const chars = [...text].length;
  return Math.max(1, Math.ceil(chars / 2200));
}

export function quantifiedRatio(resume: Resume): number {
  const bullets = [...resume.work, ...resume.projects].flatMap((item) => item.highlights.filter((line) => line.trim()));
  if (!bullets.length) return 0;
  return bullets.filter((line) => NUMBER.test(line)).length / bullets.length;
}

export function buildQualityReport(resume: Resume, locale: Locale = "zh"): QualityReport {
  const zh = locale === "zh";
  const workOk = resume.work.length > 0;
  const dated = workOk && resume.work.every((item) => item.startDate && (item.current || item.endDate));
  const bullets = workOk && resume.work.every((item) => item.highlights.filter((line) => line.trim().length > 8).length >= 2);
  const quantified = quantifiedRatio(resume) >= 0.4;
  const pages = estimatePageCount(resume);

  const checks = [
    { id: "name", ok: Boolean(resume.basics.name.trim()), label: zh ? "写了姓名" : "Name is filled" },
    { id: "email", ok: /@/.test(resume.basics.email), label: zh ? "邮箱可被 ATS 识别" : "Email looks parseable" },
    { id: "phone", ok: resume.basics.phone.replace(/\D/g, "").length >= 8, label: zh ? "留了电话" : "Phone is present" },
    {
      id: "summary",
      ok: resume.basics.summary.trim().length >= 40,
      label: zh ? "简介至少 3 句，点明方向" : "Summary is at least a short paragraph",
    },
    { id: "work", ok: workOk, label: zh ? "至少一段工作经历" : "At least one role" },
    { id: "dates", ok: dated, label: zh ? "每段经历都有起止时间" : "Every role has dates" },
    { id: "bullets", ok: bullets, label: zh ? "每段经历至少 2 条要点" : "Each role has 2+ bullets" },
    { id: "metrics", ok: quantified, label: zh ? "至少 40% 要点带数字" : "At least 40% of bullets are quantified" },
    {
      id: "skills",
      ok: resume.skills.some((group) => group.keywords.length >= 3),
      label: zh ? "技能里有可检索的关键词" : "Skills include searchable keywords",
    },
    { id: "education", ok: resume.education.length > 0, label: zh ? "写了教育经历" : "Education is present" },
    {
      id: "pages",
      ok: pages <= 1,
      label: zh ? `预估 ${pages} 页，校招/社招初筛更吃一页` : `About ${pages} page(s); one page scans better`,
    },
  ];

  const passed = checks.filter((item) => item.ok).length;
  return {
    passed,
    total: checks.length,
    score: Math.round((passed / checks.length) * 100),
    checks,
  };
}
