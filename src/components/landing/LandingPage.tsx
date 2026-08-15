"use client";

import Link from "next/link";
import { ArrowRight, ClipboardCheck, FileSearch, FolderGit2, Lock, Mail, Share2, Sparkles, Wand2 } from "lucide-react";
import { ROLE_PRESETS } from "@/lib/samples";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";

export function LandingPage() {
  const language = useEditorStore((state) => state.settings.language);
  const setLocale = useEditorStore((state) => state.setLocale);
  const loadSample = useEditorStore((state) => state.loadSample);
  const reset = useEditorStore((state) => state.reset);
  const c = t(language);

  const features = [
    { icon: Lock, title: c.privacy, desc: c.privacyDesc },
    { icon: FileSearch, title: c.ats, desc: c.atsDesc },
    { icon: Wand2, title: c.ai, desc: c.aiDesc },
    { icon: Sparkles, title: c.export, desc: c.exportDesc },
  ];

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-[size:48px_48px] opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 text-accent shadow-glow">V</span>
          <div>
            <div>{c.brand}</div>
            <div className="text-[11px] font-normal text-slate-400">{c.studio}</div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <button
            type="button"
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
            onClick={() => setLocale(language === "zh" ? "en" : "zh")}
          >
            {language === "zh" ? "EN" : "中文"}
          </button>
          <Link href="/parser" className="hidden text-slate-300 sm:inline">
            {c.parser}
          </Link>
          <Link href="/share" className="hidden text-slate-300 sm:inline">
            {c.openShare}
          </Link>
          <Link href="/editor" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-950">
            {c.openEditor}
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-10">
        <p className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-accent-glow">
          {c.studio} · Open Source
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">{c.tagline}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{c.heroLead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/editor"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink-950"
          >
            {c.startBlank}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/editor"
            onClick={() => loadSample()}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white"
          >
            {c.startSample}
          </Link>
        </div>

        <section className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <feature.icon className="mb-4 h-5 w-5 text-accent" />
              <h2 className="text-base font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{feature.desc}</p>
            </article>
          ))}
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">{c.rolesTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ROLE_PRESETS.map((preset) => (
              <Link
                key={preset.id}
                href="/editor"
                onClick={() => loadSample(preset.resume)}
                className="group rounded-2xl border border-white/10 bg-ink-900 p-5 transition hover:border-accent/40 hover:shadow-glow"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{preset.titleEn}</p>
                <h3 className="mt-2 text-xl font-semibold">{preset.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{preset.blurb}</p>
                <p className="mt-4 text-sm text-accent group-hover:underline">{c.openEditor} →</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">{c.extrasTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: FolderGit2, title: c.drafts, desc: c.draftsDesc },
              { icon: ClipboardCheck, title: c.checklist, desc: c.checklistDesc },
              { icon: Mail, title: c.applyKit, desc: c.applyKitDesc },
              { icon: Share2, title: c.shareReview, desc: c.shareReviewDesc },
            ].map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <feature.icon className="mb-4 h-5 w-5 text-accent" />
                <h3 className="text-base font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-3">
          <h2 className="md:col-span-3 text-2xl font-semibold">{c.howTitle}</h2>
          {[c.step1, c.step2, c.step3].map((step, index) => (
            <article key={step} className="rounded-2xl border border-white/10 p-5">
              <div className="mb-3 text-3xl font-semibold text-white/20">0{index + 1}</div>
              <p className="text-sm leading-6 text-slate-300">{step}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{c.inspired}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a className="rounded-full bg-white/10 px-4 py-2" href="https://github.com/xitanggg/open-resume" target="_blank" rel="noreferrer">
              OpenResume
            </a>
            <a className="rounded-full bg-white/10 px-4 py-2" href="https://github.com/amruthpillai/reactive-resume" target="_blank" rel="noreferrer">
              Reactive Resume
            </a>
            <a className="rounded-full bg-white/10 px-4 py-2" href="https://jsonresume.org/" target="_blank" rel="noreferrer">
              JSON Resume
            </a>
          </div>
        </section>
      </main>
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 text-center text-xs text-slate-500">{c.footer}</footer>
    </div>
  );
}
