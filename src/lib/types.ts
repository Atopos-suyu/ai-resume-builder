export type Locale = "zh" | "en";

export type TemplateId = "classic" | "modern" | "elegant";

export type WorkItem = {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
};

export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  major: string;
  startDate: string;
  endDate: string;
  details: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  highlights: string[];
};

export type SkillGroup = {
  id: string;
  name: string;
  keywords: string[];
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  date: string;
};

export type LanguageItem = {
  id: string;
  name: string;
  level: string;
};

export type ResumeBasics = {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  summary: string;
};

export type Resume = {
  id: string;
  locale: Locale;
  updatedAt: string;
  basics: ResumeBasics;
  work: WorkItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
};

export type ResumeSettings = {
  template: TemplateId;
  themeColor: string;
  fontSize: number;
  language: Locale;
};

export type AiProviderSettings = {
  apiKey: string;
  baseUrl: string;
  model: string;
};

export type AiAction = "summary" | "polish" | "tailor" | "bullets" | "cover" | "email" | "interview";

export const AI_ACTIONS: AiAction[] = [
  "summary",
  "polish",
  "tailor",
  "bullets",
  "cover",
  "email",
  "interview",
];

export type ResumeDraft = {
  id: string;
  name: string;
  resume: Resume;
  jobDescription: string;
  targetCompany: string;
  targetRole: string;
  coverLetter: string;
  emailDraft: string;
  interviewBrief: string;
  updatedAt: string;
};

export type QualityCheck = {
  id: string;
  ok: boolean;
  label: string;
};

export type QualityReport = {
  passed: number;
  total: number;
  score: number;
  checks: QualityCheck[];
};

export type AtsResult = {
  score: number;
  matched: string[];
  missing: string[];
  coverage: number;
  completeness: number;
  suggestions: string[];
};

export const THEME_PRESETS = [
  "#0f766e",
  "#1d4ed8",
  "#7c3aed",
  "#be123c",
  "#0f172a",
  "#c2410c",
] as const;

export const EMPTY_RESUME: Resume = {
  id: "draft",
  locale: "zh",
  updatedAt: new Date(0).toISOString(),
  basics: {
    name: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    github: "",
    linkedin: "",
    summary: "",
  },
  work: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
  languages: [],
};
