import type { AtsResult, Locale, Resume } from "./types";

const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "or",
  "the",
  "to",
  "of",
  "in",
  "on",
  "for",
  "with",
  "by",
  "as",
  "at",
  "is",
  "are",
  "be",
  "we",
  "you",
  "our",
  "your",
  "this",
  "that",
  "from",
  "will",
  "can",
  "able",
  "about",
  "into",
  "over",
  "such",
  "than",
  "then",
  "them",
  "they",
  "their",
  "have",
  "has",
  "had",
  "not",
  "but",
  "if",
  "it",
  "its",
  "job",
  "role",
  "team",
  "work",
  "working",
  "experience",
  "required",
  "requirements",
  "preferred",
  "plus",
  "including",
  "using",
  "use",
  "etc",
  "other",
  "more",
  "years",
  "year",
  "strong",
  "good",
  "great",
  "across",
  "within",
  "以及",
  "或者",
  "我们",
  "你们",
  "一个",
  "具备",
  "相关",
  "经验",
  "负责",
  "优先",
  "要求",
  "岗位",
  "职位",
  "工作",
  "能力",
  "熟悉",
  "了解",
  "掌握",
  "以上",
  "进行",
  "通过",
  "能够",
  "可以",
  "需要",
  "完成",
  "参与",
  "良好",
  "优秀",
]);

const TECH_HINTS = [
  "python",
  "typescript",
  "javascript",
  "react",
  "next.js",
  "nextjs",
  "node",
  "java",
  "go",
  "rust",
  "c++",
  "pytorch",
  "tensorflow",
  "langchain",
  "langgraph",
  "llamaindex",
  "rag",
  "agent",
  "llm",
  "gpt",
  "embedding",
  "vector",
  "milvus",
  "faiss",
  "pgvector",
  "elasticsearch",
  "redis",
  "postgresql",
  "mysql",
  "docker",
  "kubernetes",
  "aws",
  "gcp",
  "azure",
  "fastapi",
  "django",
  "spring",
  "graphql",
  "rest",
  "ci/cd",
  "git",
  "linux",
  "spark",
  "airflow",
  "prompt",
  "fine-tuning",
  "evaluation",
  "评测",
  "检索",
  "向量",
];

export function flattenResumeText(resume: Resume): string {
  const skillWords = resume.skills.flatMap((group) => [group.name, ...group.keywords]);
  const parts = [
    resume.basics.name,
    resume.basics.headline,
    resume.basics.summary,
    resume.basics.location,
    ...resume.work.flatMap((item) => [item.company, item.title, item.location, ...item.highlights]),
    ...resume.education.flatMap((item) => [item.school, item.degree, item.major, item.details]),
    ...resume.projects.flatMap((item) => [item.name, item.role, ...item.highlights]),
    ...skillWords,
    ...resume.certifications.flatMap((item) => [item.name, item.issuer]),
    ...resume.languages.flatMap((item) => [item.name, item.level]),
  ];
  return parts.filter(Boolean).join("\n");
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[（）()【】[\]{},.;:!?/\\|<>"'`~]/g, " ")
    .split(/[\s、，。；：/·•]+/)
    .map((token) => token.trim())
    .filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

export function extractKeywords(jobDescription: string, limit = 24): string[] {
  const counts = new Map<string, number>();
  for (const token of tokenize(jobDescription)) {
    const weight = TECH_HINTS.includes(token) ? 3 : 1;
    counts.set(token, (counts.get(token) ?? 0) + weight);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([token]) => token);
}

function completenessScore(resume: Resume): number {
  const checks = [
    resume.basics.name,
    resume.basics.headline,
    resume.basics.email,
    resume.basics.phone,
    resume.basics.summary.length >= 40,
    resume.work.length > 0,
    resume.work.some((item) => item.highlights.some((line) => line.trim().length > 8)),
    resume.education.length > 0,
    resume.skills.some((group) => group.keywords.length > 0),
    resume.projects.length > 0 || resume.work.length > 1,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

export function scoreResumeAgainstJob(
  resume: Resume,
  jobDescription: string,
  locale: Locale = "zh",
): AtsResult {
  const resumeText = flattenResumeText(resume).toLowerCase();
  const keywords = extractKeywords(jobDescription);
  const matched = keywords.filter((keyword) => resumeText.includes(keyword));
  const missing = keywords.filter((keyword) => !resumeText.includes(keyword));
  const coverage = keywords.length === 0 ? 0 : Math.round((matched.length / keywords.length) * 100);
  const completeness = completenessScore(resume);
  const score = keywords.length === 0 ? completeness : Math.round(coverage * 0.7 + completeness * 0.3);

  const suggestions: string[] = [];
  if (!resume.basics.summary || resume.basics.summary.length < 40) {
    suggestions.push(locale === "zh" ? "补一段 3–4 句的个人简介，点明方向与结果。" : "Add a 3–4 sentence summary with direction and outcomes.");
  }
  if (resume.work.every((item) => item.highlights.length < 2)) {
    suggestions.push(locale === "zh" ? "每段经历至少写 2–4 条可量化要点。" : "Write 2–4 quantified bullets per role.");
  }
  if (missing.length) {
    suggestions.push(
      locale === "zh"
        ? `在技能或项目中自然补上：${missing.slice(0, 6).join("、")}。不要堆砌无关词。`
        : `Weave in missing keywords where true: ${missing.slice(0, 6).join(", ")}.`,
    );
  }
  if (!resume.projects.length) {
    suggestions.push(locale === "zh" ? "补 1–2 个能展示产出的项目，ATS 和面试官都爱看链接。" : "Add 1–2 projects with links so both ATS and humans can verify work.");
  }
  if (resume.work.some((item) => item.highlights.some((line) => line.length > 90))) {
    suggestions.push(locale === "zh" ? "个别要点偏长，压到一行半以内更利于扫描。" : "Trim a few long bullets so they scan in one pass.");
  }

  return { score, matched, missing, coverage, completeness, suggestions };
}

export function collectResumeKeywords(resume: Resume): string[] {
  return [...new Set(tokenize(flattenResumeText(resume)))].slice(0, 40);
}
