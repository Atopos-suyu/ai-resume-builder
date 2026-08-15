"use client";

import Link from "next/link";
import { useRef } from "react";
import { Download, FileJson, FileText, Upload } from "lucide-react";
import { ROLE_PRESETS } from "@/lib/samples";
import { downloadTextFile, fileStem, printResumePdf, resumeToMarkdown } from "@/lib/export";
import { t } from "@/lib/i18n";
import { parseResumeJson } from "@/lib/schema";
import { useEditorStore } from "@/lib/store";
import { THEME_PRESETS, type TemplateId } from "@/lib/types";
import { AiPanel } from "./AiPanel";
import { AtsPanel } from "./AtsPanel";
import { PreviewPane } from "./PreviewPane";
import { ResumeForm } from "./ResumeForm";

export function EditorShell() {
  const resume = useEditorStore((state) => state.resume);
  const settings = useEditorStore((state) => state.settings);
  const setSettings = useEditorStore((state) => state.setSettings);
  const setResume = useEditorStore((state) => state.setResume);
  const setLocale = useEditorStore((state) => state.setLocale);
  const reset = useEditorStore((state) => state.reset);
  const loadSample = useEditorStore((state) => state.loadSample);
  const fileRef = useRef<HTMLInputElement>(null);
  const c = t(settings.language);

  const templates: { id: TemplateId; label: string }[] = [
    { id: "classic", label: c.classic },
    { id: "modern", label: c.modern },
    { id: "elegant", label: c.elegant },
  ];

  return (
    <div className="editor-shell min-h-screen bg-[#eef1f6] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-900 text-xs text-accent">V</span>
              {c.brand}
            </Link>
            <nav className="hidden items-center gap-3 text-sm text-slate-500 sm:flex">
              <Link href="/editor" className="text-slate-900">
                {c.editor}
              </Link>
              <Link href="/parser">{c.parser}</Link>
            </nav>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
              value={settings.language}
              onChange={(e) => setLocale(e.target.value === "en" ? "en" : "zh")}
            >
              <option value="zh">中文</option>
              <option value="en">English</option>
            </select>
            <button type="button" className="toolbar-btn" onClick={() => printResumePdf()}>
              <Download className="h-3.5 w-3.5" />
              {c.downloadPdf}
            </button>
            <button
              type="button"
              className="toolbar-btn"
              onClick={() => downloadTextFile(`${fileStem(resume)}.json`, JSON.stringify(resume, null, 2), "application/json")}
            >
              <FileJson className="h-3.5 w-3.5" />
              {c.downloadJson}
            </button>
            <button
              type="button"
              className="toolbar-btn"
              onClick={() => downloadTextFile(`${fileStem(resume)}.md`, resumeToMarkdown(resume), "text/markdown")}
            >
              <FileText className="h-3.5 w-3.5" />
              {c.downloadMd}
            </button>
            <button type="button" className="toolbar-btn" onClick={() => fileRef.current?.click()}>
              <Upload className="h-3.5 w-3.5" />
              {c.importJson}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                try {
                  setResume(parseResumeJson(JSON.parse(await file.text())));
                } catch {
                  window.alert("Invalid resume JSON");
                }
                event.target.value = "";
              }}
            />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-4 px-4 py-4 xl:grid-cols-[360px_minmax(0,1fr)_320px]">
        <aside className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{c.template}</p>
              <div className="flex gap-2">
                <button type="button" className="text-xs text-slate-500 hover:text-slate-900" onClick={() => loadSample()}>
                  {c.loadSample}
                </button>
                <button type="button" className="text-xs text-rose-500" onClick={() => reset()}>
                  {c.reset}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {templates.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSettings({ template: item.id })}
                  className={`rounded-lg border px-2 py-2 text-xs ${
                    settings.template === item.id ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="mb-2 mt-4 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{c.color}</p>
            <div className="flex flex-wrap gap-2">
              {THEME_PRESETS.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={color}
                  onClick={() => setSettings({ themeColor: color })}
                  className="h-6 w-6 rounded-full border border-white shadow"
                  style={{ background: color, outline: settings.themeColor === color ? "2px solid #0f172a" : undefined }}
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ROLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => loadSample(preset.resume)}
                  className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] text-slate-600 hover:border-slate-900"
                >
                  {settings.language === "zh" ? preset.title : preset.titleEn}
                </button>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <ResumeForm />
          </section>
        </aside>

        <section className="min-h-[80vh] rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <PreviewPane />
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <AtsPanel />
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <AiPanel />
          </section>
          <p className="px-1 text-[11px] leading-relaxed text-slate-500">{c.printHint}</p>
        </aside>
      </div>
    </div>
  );
}
