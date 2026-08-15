import { createId } from "./id";
import { parseResumeJson } from "./schema";
import { EMPTY_RESUME, type Resume } from "./types";

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /(?:\+?\d{1,3}[\s-]?)?(?:\d{3,4}[\s-]){2}\d{3,4}/;
const URL = /https?:\/\/[^\s)]+/i;
const GITHUB = /github\.com\/[A-Za-z0-9_.-]+/i;
const LINKEDIN = /linkedin\.com\/in\/[A-Za-z0-9_.-]+/i;

const SECTION_ALIASES: Record<string, keyof Pick<Resume, "work" | "education" | "projects" | "skills" | "certifications" | "languages"> | "summary"> = {
  summary: "summary",
  profile: "summary",
  about: "summary",
  简介: "summary",
  个人简介: "summary",
  experience: "work",
  work: "work",
  employment: "work",
  工作经历: "work",
  经历: "work",
  education: "education",
  教育经历: "education",
  教育: "education",
  projects: "projects",
  项目经历: "projects",
  项目: "projects",
  skills: "skills",
  技能: "skills",
  certifications: "certifications",
  证书: "certifications",
  languages: "languages",
  语言: "languages",
};

function headingKey(line: string) {
  const normalized = line.replace(/[#*_:\-—]/g, "").trim().toLowerCase();
  return SECTION_ALIASES[normalized];
}

function splitHighlights(block: string): string[] {
  return block
    .split(/\n/)
    .map((line) => line.replace(/^[-*•、\d.]+\s*/, "").trim())
    .filter((line) => line.length > 1);
}

export function parseResumeText(text: string): Resume {
  const trimmed = text.trim();
  if (!trimmed) {
    return { ...EMPTY_RESUME, id: "parsed", updatedAt: new Date().toISOString() };
  }

  if (trimmed.startsWith("{")) {
    return parseResumeJson(JSON.parse(trimmed));
  }

  const lines = trimmed.split(/\r?\n/).map((line) => line.trim());
  const resume: Resume = {
    ...EMPTY_RESUME,
    id: "parsed",
    updatedAt: new Date().toISOString(),
    basics: { ...EMPTY_RESUME.basics },
    work: [],
    education: [],
    projects: [],
    skills: [],
    certifications: [],
    languages: [],
  };

  const nameLine = lines.find((line) => line && !EMAIL.test(line) && !line.includes("http") && line.length < 40);
  resume.basics.name = nameLine?.replace(/^#\s*/, "") ?? "";

  const email = trimmed.match(EMAIL)?.[0] ?? "";
  const phone = trimmed.match(PHONE)?.[0] ?? "";
  const website = trimmed.match(URL)?.[0] ?? "";
  resume.basics.email = email;
  resume.basics.phone = phone;
  resume.basics.website = website;
  resume.basics.github = trimmed.match(GITHUB)?.[0] ?? "";
  resume.basics.linkedin = trimmed.match(LINKEDIN)?.[0] ?? "";

  const headline = lines.find(
    (line) =>
      line !== nameLine &&
      line.length > 4 &&
      line.length < 60 &&
      !EMAIL.test(line) &&
      !PHONE.test(line) &&
      (line.includes("工程师") || line.includes("Engineer") || line.includes("·") || line.includes("|")),
  );
  resume.basics.headline = headline ?? "";

  let current: ReturnType<typeof headingKey> | undefined;
  let bucket: string[] = [];

  const flush = () => {
    if (!current || !bucket.length) {
      bucket = [];
      return;
    }
    const block = bucket.join("\n").trim();
    if (current === "summary") {
      resume.basics.summary = block.replace(/^[-*•]\s*/gm, "");
    } else if (current === "skills") {
      const keywords = block
        .split(/[,，、|]/)
        .map((item) => item.replace(/^[-*•]\s*/, "").trim())
        .filter(Boolean);
      resume.skills.push({ id: createId("skill"), name: "Skills", keywords });
    } else if (current === "work") {
      const [first, ...rest] = splitHighlights(block);
      resume.work.push({
        id: createId("work"),
        company: first?.split(/[·|]/)[1]?.trim() || first || "",
        title: first?.split(/[·|]/)[0]?.trim() || "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        highlights: rest,
      });
    } else if (current === "education") {
      const [first, ...rest] = splitHighlights(block);
      resume.education.push({
        id: createId("edu"),
        school: first || "",
        degree: "",
        major: "",
        startDate: "",
        endDate: "",
        details: rest.join("；"),
      });
    } else if (current === "projects") {
      const [first, ...rest] = splitHighlights(block);
      resume.projects.push({
        id: createId("proj"),
        name: first || "",
        role: "",
        url: "",
        startDate: "",
        endDate: "",
        highlights: rest,
      });
    } else if (current === "languages") {
      for (const item of splitHighlights(block)) {
        const [name, level = ""] = item.split(/[·|,，]/);
        resume.languages.push({ id: createId("lang"), name: name.trim(), level: level.trim() });
      }
    } else if (current === "certifications") {
      for (const item of splitHighlights(block)) {
        resume.certifications.push({ id: createId("cert"), name: item, issuer: "", date: "" });
      }
    }
    bucket = [];
  };

  for (const line of lines) {
    const key = headingKey(line);
    if (key) {
      flush();
      current = key;
      continue;
    }
    if (current) bucket.push(line);
  }
  flush();

  if (!resume.basics.summary) {
    const prose = lines.find((line) => line.length > 50 && !line.startsWith("-") && !line.startsWith("#"));
    resume.basics.summary = prose ?? "";
  }

  return resume;
}

export function parserCoverage(original: string, parsed: Resume): number {
  const haystack = JSON.stringify(parsed).toLowerCase();
  const tokens = original
    .toLowerCase()
    .split(/[\s,，。；:：/|]+/)
    .filter((token) => token.length > 3)
    .slice(0, 40);
  if (!tokens.length) return 0;
  const hit = tokens.filter((token) => haystack.includes(token)).length;
  return Math.round((hit / tokens.length) * 100);
}
