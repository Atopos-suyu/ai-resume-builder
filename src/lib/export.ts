import type { Resume } from "./types";

export function resumeToMarkdown(resume: Resume): string {
  const { basics } = resume;
  const contact = [basics.email, basics.phone, basics.location, basics.website, basics.github, basics.linkedin]
    .filter(Boolean)
    .join(" · ");

  const lines = [
    `# ${basics.name || "Untitled"}`,
    basics.headline ? `**${basics.headline}**` : "",
    contact,
    "",
    basics.summary ? `## Summary\n\n${basics.summary}` : "",
  ];

  if (resume.work.length) {
    lines.push("", "## Experience", "");
    for (const item of resume.work) {
      const dates = [item.startDate, item.current ? "Present" : item.endDate].filter(Boolean).join(" – ");
      lines.push(`### ${item.title} · ${item.company}`, `${[item.location, dates].filter(Boolean).join(" · ")}`, "");
      for (const highlight of item.highlights.filter(Boolean)) {
        lines.push(`- ${highlight}`);
      }
      lines.push("");
    }
  }

  if (resume.projects.length) {
    lines.push("## Projects", "");
    for (const item of resume.projects) {
      lines.push(`### ${item.name}${item.role ? ` · ${item.role}` : ""}`);
      if (item.url) lines.push(item.url);
      for (const highlight of item.highlights.filter(Boolean)) {
        lines.push(`- ${highlight}`);
      }
      lines.push("");
    }
  }

  if (resume.education.length) {
    lines.push("## Education", "");
    for (const item of resume.education) {
      lines.push(`- **${item.school}** · ${[item.degree, item.major].filter(Boolean).join(" · ")} · ${item.startDate} – ${item.endDate}`);
      if (item.details) lines.push(`  - ${item.details}`);
    }
  }

  if (resume.skills.length) {
    lines.push("", "## Skills", "");
    for (const group of resume.skills) {
      lines.push(`- **${group.name}**: ${group.keywords.join(", ")}`);
    }
  }

  if (resume.certifications.length) {
    lines.push("", "## Certifications", "");
    for (const item of resume.certifications) {
      lines.push(`- ${item.name} · ${item.issuer} · ${item.date}`);
    }
  }

  if (resume.languages.length) {
    lines.push("", "## Languages", "");
    for (const item of resume.languages) {
      lines.push(`- ${item.name} · ${item.level}`);
    }
  }

  return lines.filter((line) => line !== undefined).join("\n").trim() + "\n";
}

export function downloadTextFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function printResumePdf() {
  window.print();
}

export function fileStem(resume: Resume, extras: { company?: string; role?: string } = {}): string {
  const parts = [resume.basics.name.trim() || "resume", extras.company, extras.role].filter(Boolean);
  return parts
    .join("-")
    .replace(/\s+/g, "-")
    .replace(/[^\w\u4e00-\u9fff-]/g, "");
}

export async function copyText(value: string) {
  await navigator.clipboard.writeText(value);
}
