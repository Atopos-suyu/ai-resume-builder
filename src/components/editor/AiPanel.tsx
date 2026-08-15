"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";
import type { AiAction } from "@/lib/types";
import { Field, TextArea, TextInput } from "../ui/Field";

export function AiPanel() {
  const resume = useEditorStore((state) => state.resume);
  const setResume = useEditorStore((state) => state.setResume);
  const jobDescription = useEditorStore((state) => state.jobDescription);
  const setJobDescription = useEditorStore((state) => state.setJobDescription);
  const ai = useEditorStore((state) => state.ai);
  const setAi = useEditorStore((state) => state.setAi);
  const language = useEditorStore((state) => state.settings.language);
  const c = t(language);
  const [busy, setBusy] = useState<AiAction | null>(null);
  const [message, setMessage] = useState("");

  async function run(action: AiAction) {
    setBusy(action);
    setMessage("");
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          resume,
          jobDescription,
          locale: language,
          provider: ai,
        }),
      });
      const data = (await response.json()) as { text?: string; resume?: typeof resume; error?: string };
      if (!response.ok) {
        throw new Error(data.error || "AI request failed");
      }
      if (data.resume) setResume(data.resume);
      setMessage(data.text || "");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "AI request failed");
    } finally {
      setBusy(null);
    }
  }

  const actions: { id: AiAction; label: string }[] = [
    { id: "summary", label: c.generateSummary },
    { id: "polish", label: c.polishBullets },
    { id: "bullets", label: c.suggestBullets },
    { id: "tailor", label: c.tailorResume },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Sparkles className="h-4 w-4 text-violet-brand" />
        {c.aiAssistant}
      </div>
      <Field label={c.jobDescription}>
        <TextArea
          rows={6}
          placeholder={c.jobPlaceholder}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            disabled={busy !== null}
            onClick={() => run(action.id)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 hover:border-accent hover:text-slate-900 disabled:opacity-50"
          >
            {busy === action.id ? "…" : action.label}
          </button>
        ))}
      </div>
      {message ? (
        <pre className="whitespace-pre-wrap rounded-lg bg-slate-900 p-3 text-xs leading-relaxed text-cyan-50">{message}</pre>
      ) : null}
      <details className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
        <summary className="cursor-pointer font-medium text-slate-800">{c.apiSettings}</summary>
        <div className="mt-3 space-y-3">
          <p className="text-xs text-slate-500">{c.localMode}</p>
          <Field label={c.apiKey}>
            <TextInput type="password" value={ai.apiKey} onChange={(e) => setAi({ apiKey: e.target.value })} />
          </Field>
          <Field label={c.baseUrl}>
            <TextInput value={ai.baseUrl} onChange={(e) => setAi({ baseUrl: e.target.value })} />
          </Field>
          <Field label={c.model}>
            <TextInput value={ai.model} onChange={(e) => setAi({ model: e.target.value })} />
          </Field>
        </div>
      </details>
    </div>
  );
}
