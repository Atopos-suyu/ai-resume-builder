"use client";

import { useState } from "react";
import { requestAi } from "@/lib/client-ai";
import { t } from "@/lib/i18n";
import { copyText } from "@/lib/export";
import { useEditorStore } from "@/lib/store";
import type { AiAction } from "@/lib/types";
import { Field, TextArea, TextInput } from "../ui/Field";

export function ApplyKit() {
  const resume = useEditorStore((state) => state.resume);
  const ai = useEditorStore((state) => state.ai);
  const language = useEditorStore((state) => state.settings.language);
  const jobDescription = useEditorStore((state) => state.jobDescription);
  const targetCompany = useEditorStore((state) => state.targetCompany);
  const targetRole = useEditorStore((state) => state.targetRole);
  const coverLetter = useEditorStore((state) => state.coverLetter);
  const emailDraft = useEditorStore((state) => state.emailDraft);
  const interviewBrief = useEditorStore((state) => state.interviewBrief);
  const setTarget = useEditorStore((state) => state.setTarget);
  const setKit = useEditorStore((state) => state.setKit);
  const c = t(language);
  const [busy, setBusy] = useState<AiAction | null>(null);
  const [copied, setCopied] = useState("");

  async function generate(action: "cover" | "email" | "interview") {
    setBusy(action);
    try {
      const data = await requestAi({
        action,
        resume,
        locale: language,
        jobDescription,
        targetCompany,
        targetRole,
        provider: ai,
      });
      if (action === "cover") setKit({ coverLetter: data.text || "" });
      if (action === "email") setKit({ emailDraft: data.text || "" });
      if (action === "interview") setKit({ interviewBrief: data.text || "" });
    } finally {
      setBusy(null);
    }
  }

  async function copy(id: string, value: string) {
    await copyText(value);
    setCopied(id);
    window.setTimeout(() => setCopied(""), 1500);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        <Field label={c.targetCompany}>
          <TextInput value={targetCompany} onChange={(e) => setTarget({ company: e.target.value })} />
        </Field>
        <Field label={c.targetRole}>
          <TextInput value={targetRole} onChange={(e) => setTarget({ role: e.target.value })} />
        </Field>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <button type="button" className="toolbar-btn justify-center" disabled={busy !== null} onClick={() => generate("cover")}>
          {busy === "cover" ? "…" : c.generateCover}
        </button>
        <button type="button" className="toolbar-btn justify-center" disabled={busy !== null} onClick={() => generate("email")}>
          {busy === "email" ? "…" : c.generateEmail}
        </button>
        <button type="button" className="toolbar-btn justify-center" disabled={busy !== null} onClick={() => generate("interview")}>
          {busy === "interview" ? "…" : c.generateInterview}
        </button>
      </div>
      <Field label={c.coverLetter}>
        <TextArea rows={7} value={coverLetter} onChange={(e) => setKit({ coverLetter: e.target.value })} />
      </Field>
      <button type="button" className="text-xs text-slate-500" onClick={() => copy("cover", coverLetter)}>
        {copied === "cover" ? c.copied : c.copy}
      </button>
      <Field label={c.emailDraft}>
        <TextArea rows={6} value={emailDraft} onChange={(e) => setKit({ emailDraft: e.target.value })} />
      </Field>
      <button type="button" className="text-xs text-slate-500" onClick={() => copy("email", emailDraft)}>
        {copied === "email" ? c.copied : c.copy}
      </button>
      <Field label={c.interviewBrief}>
        <TextArea rows={7} value={interviewBrief} onChange={(e) => setKit({ interviewBrief: e.target.value })} />
      </Field>
      <button type="button" className="text-xs text-slate-500" onClick={() => copy("brief", interviewBrief)}>
        {copied === "brief" ? c.copied : c.copy}
      </button>
    </div>
  );
}
