import type { AiAction, AiProviderSettings, Locale, Resume } from "./types";

export async function requestAi(input: {
  action: AiAction;
  resume: Resume;
  locale: Locale;
  jobDescription?: string;
  targetCompany?: string;
  targetRole?: string;
  provider: AiProviderSettings;
}) {
  const response = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = (await response.json()) as { text?: string; resume?: Resume; error?: string };
  if (!response.ok) {
    throw new Error(data.error || "AI request failed");
  }
  return data;
}
