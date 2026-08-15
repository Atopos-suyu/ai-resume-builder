import type { ReactNode } from "react";
import type { Resume, ResumeSettings } from "@/lib/types";

export function formatRange(start: string, end: string, current: boolean, presentLabel: string) {
  if (!start && !end && !current) return "";
  return [start, current ? presentLabel : end].filter(Boolean).join(" – ");
}

export function ContactLine({ resume }: { resume: Resume }) {
  const items = [
    resume.basics.email,
    resume.basics.phone,
    resume.basics.location,
    resume.basics.website,
    resume.basics.github,
    resume.basics.linkedin,
  ].filter(Boolean);
  return <p className="resume-contact">{items.join("  ·  ")}</p>;
}

export function Section({
  title,
  color,
  children,
  variant = "rule",
}: {
  title: string;
  color: string;
  children: ReactNode;
  variant?: "rule" | "bar" | "plain";
}) {
  if (!children) return null;
  return (
    <section className="resume-section">
      <h2
        className={
          variant === "bar"
            ? "resume-h-bar"
            : variant === "plain"
              ? "resume-h-plain"
              : "resume-h-rule"
        }
        style={variant === "bar" ? { background: color, color: "#fff" } : { color, borderColor: color }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  const visible = items.filter((item) => item.trim());
  if (!visible.length) return null;
  return (
    <ul className="resume-bullets">
      {visible.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function labels(settings: ResumeSettings) {
  const zh = settings.language === "zh";
  return {
    summary: zh ? "个人简介" : "Summary",
    work: zh ? "工作经历" : "Experience",
    education: zh ? "教育经历" : "Education",
    projects: zh ? "项目经历" : "Projects",
    skills: zh ? "专业技能" : "Skills",
    certifications: zh ? "证书" : "Certifications",
    languages: zh ? "语言" : "Languages",
    present: zh ? "至今" : "Present",
  };
}
