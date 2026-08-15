import { flattenResumeText, scoreResumeAgainstJob } from "./ats";
import { localCoverLetter, localEmailDraft, localInterviewBrief } from "./kit";
import type { AiAction, Locale, Resume } from "./types";

export type LocalAiContext = {
  jobDescription?: string;
  targetCompany?: string;
  targetRole?: string;
};

const ZH_VERBS = ["负责", "参与", "完成", "进行", "做了", "帮忙", "学习"];
const EN_VERBS: Record<string, string> = {
  helped: "Drove",
  worked: "Delivered",
  responsible: "Owned",
  participated: "Shipped",
  did: "Built",
  made: "Built",
};

export function localSummary(resume: Resume, locale: Locale): string {
  const latest = resume.work[0];
  const skills = resume.skills.flatMap((group) => group.keywords).slice(0, 6);
  const years = resume.work.length >= 2 ? (locale === "zh" ? "多年" : "several years of") : locale === "zh" ? "扎实的" : "hands-on";
  if (locale === "en") {
    return [
      `${resume.basics.headline || "Engineer"} with ${years} experience${latest ? ` most recently as ${latest.title} at ${latest.company}` : ""}.`,
      skills.length ? `Core toolkit: ${skills.join(", ")}.` : "",
      "I care about measurable outcomes, clear evaluation, and shipping features people actually use.",
    ]
      .filter(Boolean)
      .join(" ");
  }
  return [
    `${resume.basics.headline || "工程师"}，具备${years}落地经验${latest ? `，最近在${latest.company}担任${latest.title}` : ""}。`,
    skills.length ? `擅长 ${skills.join("、")}。` : "",
    "习惯用评测和数据说话，把模型或产品能力做成可上线、可回滚的功能。",
  ]
    .filter(Boolean)
    .join("");
}

export function polishLine(line: string, locale: Locale): string {
  const trimmed = line.trim();
  if (!trimmed) return trimmed;
  if (locale === "en") {
    const words = trimmed.split(/\s+/);
    const first = words[0]?.toLowerCase() ?? "";
    if (EN_VERBS[first]) {
      words[0] = EN_VERBS[first];
    } else if (words[0] && words[0] === words[0].toLowerCase()) {
      words[0] = words[0][0].toUpperCase() + words[0].slice(1);
    }
    let next = words.join(" ");
    if (!/\d/.test(next) && next.length < 80) {
      next += " — measured impact with a concrete metric.";
    }
    return next;
  }
  let next = trimmed;
  for (const verb of ZH_VERBS) {
    if (next.startsWith(verb)) {
      next = next.replace(verb, "主导");
      break;
    }
  }
  if (!/\d/.test(next) && next.length < 40) {
    next += "，用数据和上线结果验证效果。";
  }
  return next;
}

export function localPolishResume(resume: Resume, locale: Locale): Resume {
  return {
    ...resume,
    basics: {
      ...resume.basics,
      summary: resume.basics.summary ? polishLine(resume.basics.summary, locale) : localSummary(resume, locale),
    },
    work: resume.work.map((item) => ({
      ...item,
      highlights: item.highlights.map((line) => polishLine(line, locale)),
    })),
    projects: resume.projects.map((item) => ({
      ...item,
      highlights: item.highlights.map((line) => polishLine(line, locale)),
    })),
  };
}

export function localSuggestBullets(resume: Resume, locale: Locale): string[] {
  const skills = resume.skills.flatMap((group) => group.keywords).slice(0, 4);
  if (locale === "en") {
    return [
      `Shipped a production feature using ${skills[0] || "TypeScript"}, reducing manual ops with a documented rollout plan.`,
      `Built an evaluation set and dashboard so model or product changes could be compared week over week.`,
      `Partnered with design and stakeholders to cut cycle time from idea to launch.`,
    ];
  }
  return [
    `基于 ${skills[0] || "现有技术栈"} 上线可观测的功能，并用灰度验证稳定性。`,
    "补齐评测集与回归门槛，避免凭感觉改模型和提示词。",
    "与产品和设计对齐验收标准，把交付周期压到可预期的节奏。",
  ];
}

export function localTailorAdvice(resume: Resume, jobDescription: string, locale: Locale): string {
  const ats = scoreResumeAgainstJob(resume, jobDescription, locale);
  const body = flattenResumeText(resume).slice(0, 200);
  if (locale === "en") {
    return [
      `ATS coverage ${ats.coverage}% (${ats.matched.length} matched, ${ats.missing.length} missing).`,
      ats.missing.length ? `Add truthful evidence for: ${ats.missing.slice(0, 8).join(", ")}.` : "Keyword coverage looks solid.",
      `Keep the first 2 bullets of the latest role aligned with the JD. Current opener context: ${body.slice(0, 80)}…`,
    ].join(" ");
  }
  return [
    `关键词覆盖 ${ats.coverage}%（命中 ${ats.matched.length}，缺失 ${ats.missing.length}）。`,
    ats.missing.length ? `请用真实经历补上：${ats.missing.slice(0, 8).join("、")}。` : "关键词覆盖已经不错。",
    "把最近一段经历的前两条改成和 JD 同一套动词与对象，简介里点出岗位最关心的能力。",
  ].join("");
}

export async function runLocalAi(
  action: AiAction,
  resume: Resume,
  locale: Locale,
  context: string | LocalAiContext = "",
) {
  const ctx: LocalAiContext = typeof context === "string" ? { jobDescription: context } : context;
  const jobDescription = ctx.jobDescription ?? "";
  switch (action) {
    case "summary":
      return { text: localSummary(resume, locale), resume };
    case "polish":
      return { text: locale === "zh" ? "已用本地规则润色要点与简介。" : "Polished with the local rule engine.", resume: localPolishResume(resume, locale) };
    case "bullets":
      return { text: localSuggestBullets(resume, locale).join("\n"), resume };
    case "tailor":
      return { text: localTailorAdvice(resume, jobDescription, locale), resume };
    case "cover":
      return {
        text: localCoverLetter(resume, locale, ctx.targetCompany, ctx.targetRole, jobDescription),
        resume,
      };
    case "email":
      return { text: localEmailDraft(resume, locale, ctx.targetCompany, ctx.targetRole), resume };
    case "interview":
      return { text: localInterviewBrief(resume, locale), resume };
    default:
      return { text: "", resume };
  }
}
