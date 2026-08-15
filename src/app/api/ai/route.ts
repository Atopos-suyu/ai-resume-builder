import { NextResponse } from "next/server";
import { runLocalAi } from "@/lib/ai";
import { resumeSchema } from "@/lib/schema";
import type { AiAction, Locale, Resume } from "@/lib/types";

type Payload = {
  action: AiAction;
  resume: Resume;
  jobDescription?: string;
  locale?: Locale;
  provider?: {
    apiKey?: string;
    baseUrl?: string;
    model?: string;
  };
};

const SYSTEM = `You are a resume writing coach for Vector AI Studio (向量AI工作室).
Rewrite only from facts in the provided resume. Never invent employers, titles, degrees, or metrics.
Keep bullets scannable, quantified when the source already has numbers, and ATS-friendly.
Return compact JSON only.`;

function actionPrompt(action: AiAction, locale: Locale, jobDescription: string) {
  const lang = locale === "en" ? "English" : "简体中文";
  if (action === "summary") {
    return `Write a 3-4 sentence professional summary in ${lang}. JSON: {"text":"...","summary":"..."}`;
  }
  if (action === "polish") {
    return `Polish the summary and all work/project highlights in ${lang}. Keep meaning. JSON: {"text":"short note","resume": <full resume object with same ids>}`;
  }
  if (action === "bullets") {
    return `Suggest 3 new bullets grounded in existing skills/projects, in ${lang}. JSON: {"text":"line1\\nline2\\nline3"}`;
  }
  return `Given this job description:\n${jobDescription || "(none)"}\nExplain how to tailor the resume in ${lang} without fabricating. JSON: {"text":"..."}`;
}

async function callModel(payload: Payload) {
  const apiKey = payload.provider?.apiKey || process.env.AI_API_KEY;
  const baseUrl = (payload.provider?.baseUrl || process.env.AI_BASE_URL || "https://api.deepseek.com/v1").replace(/\/$/, "");
  const model = payload.provider?.model || process.env.AI_MODEL || "deepseek-chat";
  if (!apiKey) return null;

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: `${actionPrompt(payload.action, payload.locale || "zh", payload.jobDescription || "")}\n\nRESUME JSON:\n${JSON.stringify(payload.resume)}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail.slice(0, 280) || "Upstream model error");
  }

  const json = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const content = json.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty model response");
  return JSON.parse(content) as { text?: string; summary?: string; resume?: Resume };
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Payload;
    const resume = resumeSchema.parse(payload.resume) as Resume;
    const locale = payload.locale === "en" ? "en" : "zh";
    const action = payload.action;

    if (!["summary", "polish", "tailor", "bullets"].includes(action)) {
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }

    try {
      const remote = await callModel({ ...payload, resume, locale, action });
      if (remote) {
        const nextResume = remote.resume ? (resumeSchema.parse(remote.resume) as Resume) : resume;
        const text = remote.text || remote.summary || "";
        if (remote.summary && !remote.resume) {
          nextResume.basics = { ...nextResume.basics, summary: remote.summary };
        }
        return NextResponse.json({ text, resume: nextResume, source: "model" });
      }
    } catch (error) {
      const fallback = await runLocalAi(action, resume, locale, payload.jobDescription);
      return NextResponse.json({
        ...fallback,
        source: "local",
        warning: error instanceof Error ? error.message : "Model unavailable",
      });
    }

    const local = await runLocalAi(action, resume, locale, payload.jobDescription);
    return NextResponse.json({ ...local, source: "local" });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Bad request" }, { status: 400 });
  }
}
