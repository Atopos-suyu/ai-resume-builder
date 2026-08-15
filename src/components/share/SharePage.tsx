"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ResumeDocument } from "@/components/templates/ResumeDocument";
import { t } from "@/lib/i18n";
import { decodeSharePayload, type SharePayload } from "@/lib/share";
import { useEditorStore } from "@/lib/store";

export function SharePage() {
  const language = useEditorStore((state) => state.settings.language);
  const importShared = useEditorStore((state) => state.importShared);
  const c = t(language);
  const [payload, setPayload] = useState<SharePayload | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const raw = window.location.hash.slice(1);
    if (!raw) return;
    try {
      setPayload(decodeSharePayload(raw));
    } catch {
      setError(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-semibold">
          {c.brand}
        </Link>
        <Link href="/editor" className="text-sm text-slate-300">
          {c.openEditor}
        </Link>
      </header>
      <main className="mx-auto max-w-5xl px-6 pb-16">
        <h1 className="text-3xl font-semibold">{c.shareReview}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">{c.shareLead}</p>
        {error ? <p className="mt-6 rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{c.shareBroken}</p> : null}
        {!payload && !error ? <p className="mt-6 text-sm text-slate-500">{c.shareLinkHint}</p> : null}
        {payload ? (
          <div className="mt-8 space-y-6">
            <Link
              href="/editor"
              className="inline-flex rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink-950"
              onClick={() => importShared(payload)}
            >
              {c.importShare}
            </Link>
            {payload.targetCompany || payload.targetRole ? (
              <p className="text-sm text-slate-400">
                {payload.targetCompany} {payload.targetRole}
              </p>
            ) : null}
            <div className="overflow-auto rounded-2xl bg-[#d7dbe3] p-6">
              <div className="mx-auto origin-top" style={{ width: 794, transform: "scale(0.72)", transformOrigin: "top center" }}>
                <div className="resume-paper shadow-paper">
                  <ResumeDocument
                    resume={payload.resume}
                    settings={{
                      template: payload.settings?.template || "classic",
                      themeColor: payload.settings?.themeColor || "#0f766e",
                      fontSize: payload.settings?.fontSize || 10.5,
                      language: payload.settings?.language || language,
                    }}
                  />
                </div>
              </div>
            </div>
            {payload.coverLetter ? (
              <pre className="whitespace-pre-wrap rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-7 text-slate-200">
                {payload.coverLetter}
              </pre>
            ) : null}
          </div>
        ) : null}
      </main>
    </div>
  );
}
