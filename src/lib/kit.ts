import { extractKeywords } from "./ats";
import type { Locale, Resume } from "./types";

function shortPitch(resume: Resume, locale: Locale) {
  const latest = resume.work[0];
  const skills = resume.skills.flatMap((group) => group.keywords).slice(0, 4);
  if (locale === "en") {
    return [
      resume.basics.headline || "Engineer",
      latest ? `most recently ${latest.title} at ${latest.company}` : "",
      skills.length ? `working with ${skills.join(", ")}` : "",
    ]
      .filter(Boolean)
      .join(", ");
  }
  return [
    resume.basics.headline || "工程师",
    latest ? `最近在${latest.company}担任${latest.title}` : "",
    skills.length ? `方向覆盖 ${skills.join("、")}` : "",
  ]
    .filter(Boolean)
    .join("，");
}

export function resumeToPlainText(resume: Resume): string {
  const { basics } = resume;
  const lines = [
    basics.name,
    basics.headline,
    [basics.email, basics.phone, basics.location, basics.website, basics.github, basics.linkedin]
      .filter(Boolean)
      .join(" | "),
    "",
    basics.summary,
    "",
  ];

  if (resume.work.length) {
    lines.push("EXPERIENCE", "");
    for (const item of resume.work) {
      lines.push(`${item.title} / ${item.company}`);
      lines.push([item.location, item.startDate, item.current ? "Present" : item.endDate].filter(Boolean).join(" | "));
      for (const highlight of item.highlights.filter(Boolean)) lines.push(`- ${highlight}`);
      lines.push("");
    }
  }

  if (resume.projects.length) {
    lines.push("PROJECTS", "");
    for (const item of resume.projects) {
      lines.push(`${item.name}${item.role ? ` / ${item.role}` : ""}`);
      if (item.url) lines.push(item.url);
      for (const highlight of item.highlights.filter(Boolean)) lines.push(`- ${highlight}`);
      lines.push("");
    }
  }

  if (resume.education.length) {
    lines.push("EDUCATION", "");
    for (const item of resume.education) {
      lines.push([item.school, item.degree, item.major, `${item.startDate} - ${item.endDate}`].filter(Boolean).join(" | "));
    }
    lines.push("");
  }

  if (resume.skills.length) {
    lines.push("SKILLS", "");
    for (const group of resume.skills) {
      lines.push(`${group.name}: ${group.keywords.join(", ")}`);
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

export function applicationStem(resume: Resume, company = "", role = ""): string {
  const parts = [resume.basics.name || "resume", company, role].map((part) =>
    part.trim().replace(/\s+/g, "-").replace(/[^\w\u4e00-\u9fff-]/g, ""),
  );
  return parts.filter(Boolean).join("-");
}

export function localCoverLetter(
  resume: Resume,
  locale: Locale,
  company = "",
  role = "",
  jobDescription = "",
): string {
  const target = company || (locale === "zh" ? "贵司" : "your team");
  const title = role || resume.basics.headline || (locale === "zh" ? "这个岗位" : "this role");
  const latest = resume.work[0];
  const proof = latest?.highlights.find((line) => line.trim()) || resume.projects[0]?.highlights[0] || "";
  const keywords = extractKeywords(jobDescription, 6);
  const overlap = resume.skills.flatMap((group) => group.keywords).filter((skill) =>
    keywords.some((keyword) => skill.toLowerCase().includes(keyword) || keyword.includes(skill.toLowerCase())),
  );

  if (locale === "en") {
    return [
      `Dear ${target} hiring team,`,
      "",
      `I am ${resume.basics.name || "a Vector AI Studio member"} applying for ${title}. ${shortPitch(resume, "en")}.`,
      "",
      latest
        ? `Most recently at ${latest.company} as ${latest.title}, I ${proof || "shipped measurable product and evaluation work"}.`
        : proof,
      overlap.length ? `The overlap I can speak to immediately: ${overlap.slice(0, 5).join(", ")}.` : "",
      "",
      "I would welcome a conversation about how this experience maps to your roadmap. Thank you for your time.",
      "",
      resume.basics.name,
      "Vector AI Studio",
      resume.basics.email,
    ]
      .filter((line) => line !== undefined)
      .join("\n")
      .replace(/\n{3,}/g, "\n\n");
  }

  return [
    `${target} 招聘团队您好：`,
    "",
    `我是${resume.basics.name || "向量AI工作室成员"}，想申请「${title}」。${shortPitch(resume, "zh")}。`,
    "",
    latest ? `最近在${latest.company}担任${latest.title}。${proof}` : proof,
    overlap.length ? `和岗位直接相关、我可以马上展开的能力：${overlap.slice(0, 5).join("、")}。` : "",
    "",
    "如需作品或评测材料，我可以补上。感谢阅读。",
    "",
    resume.basics.name,
    "向量AI工作室",
    resume.basics.email,
  ]
    .filter((line) => line !== undefined)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}

export function localEmailDraft(resume: Resume, locale: Locale, company = "", role = ""): string {
  const title = role || resume.basics.headline || (locale === "zh" ? "岗位" : "role");
  const dest = company || (locale === "zh" ? "贵司" : "your team");
  if (locale === "en") {
    return [
      `Subject: Application for ${title} — ${resume.basics.name || "Candidate"} · Vector AI Studio`,
      "",
      `Hello ${dest},`,
      "",
      `Please find my resume for ${title}. I work at Vector AI Studio and can speak to ${resume.skills[0]?.keywords.slice(0, 3).join(", ") || "the attached experience"}.`,
      "",
      resume.basics.email ? `Best,\n${resume.basics.name}\n${resume.basics.email}` : `Best,\n${resume.basics.name}`,
    ].join("\n");
  }
  return [
    `主题：应聘${title}｜${resume.basics.name || "候选人"}｜向量AI工作室`,
    "",
    `${dest} 您好，`,
    "",
    `附上我的简历，申请「${title}」。我来自向量AI工作室，可展开的方向包括 ${resume.skills[0]?.keywords.slice(0, 3).join("、") || "附件里的项目与经历"}。`,
    "",
    `${resume.basics.name}`,
    resume.basics.email,
    resume.basics.phone,
  ]
    .filter((line) => line !== undefined)
    .join("\n");
}

export function localInterviewBrief(resume: Resume, locale: Locale): string {
  const stories = resume.work.flatMap((job) =>
    job.highlights
      .filter((line) => line.trim())
      .slice(0, 2)
      .map((highlight) => ({ job, highlight })),
  ).slice(0, 5);

  if (locale === "en") {
    const lines = ["Interview brief — keep answers to 90 seconds", ""];
    for (const story of stories) {
      lines.push(`• ${story.job.title} @ ${story.job.company}`);
      lines.push(`  Situation: What was broken or missing before this work?`);
      lines.push(`  Action: ${story.highlight}`);
      lines.push(`  Result: Name the metric already in the bullet; do not invent a new one.`);
      lines.push("");
    }
    if (resume.projects[0]) {
      lines.push(`Portfolio closer: ${resume.projects[0].name} — open the link and narrate one tradeoff.`);
    }
    return lines.join("\n").trim() + "\n";
  }

  const lines = ["面试提纲（每题控制在 90 秒）", ""];
  for (const story of stories) {
    lines.push(`• ${story.job.title}｜${story.job.company}`);
    lines.push("  情境：当时缺什么，为什么要做。");
    lines.push(`  行动：${story.highlight}`);
    lines.push("  结果：只用要点里已经出现的数字，不要临场编造。");
    lines.push("");
  }
  if (resume.projects[0]) {
    lines.push(`收尾作品：打开 ${resume.projects[0].name} 的链接，讲一个取舍。`);
  }
  return lines.join("\n").trim() + "\n";
}
