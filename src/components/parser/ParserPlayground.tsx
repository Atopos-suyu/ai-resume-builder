"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { parseResumeText, parserCoverage } from "@/lib/parser";
import { resumeToMarkdown } from "@/lib/export";
import { SAMPLE_AI_ENGINEER } from "@/lib/samples";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";

const starter = resumeToMarkdown(SAMPLE_AI_ENGINEER);

export function ParserPlayground() {
  const language = useEditorStore((state) => state.settings.language);
  const setResume = useEditorStore((state) => state.setResume);
  const c = t(language);
  const [source, setSource] = useState(starter);
  const parsed = useMemo(() => {
    try {
      return parseResumeText(source);
    } catch {
      return null;
    }
  }, [source]);
  const coverage = parsed ? parserCoverage(source, parsed) : 0;

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-semibold">
          {c.brand}
        </Link>
        <Link href="/editor" className="rounded-full bg-white px-4 py-2 text-sm text-ink-950">
          {c.openEditor}
        </Link>
      </header>
      <main className="mx-auto max-w-6xl px-6 pb-16">
        <h1 className="text-3xl font-semibold">{c.parser}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">{c.parserLead}</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <textarea
            className="min-h-[520px] rounded-2xl border border-white/10 bg-ink-900 p-4 font-mono text-xs leading-6 text-slate-200 outline-none"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-400">
                {c.scoreLabel}: <span className="text-white">{coverage}%</span>
              </p>
              {parsed ? (
                <button
                  type="button"
                  className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink-950"
                  onClick={() => setResume(parsed)}
                >
                  {c.openEditor}
                </button>
              ) : null}
            </div>
            <pre className="max-h-[480px] overflow-auto whitespace-pre-wrap text-xs leading-6 text-cyan-50">
              {parsed ? JSON.stringify(parsed, null, 2) : "Parse error"}
            </pre>
          </div>
        </div>
      </main>
    </div>
  );
}
