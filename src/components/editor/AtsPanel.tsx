"use client";

import { scoreResumeAgainstJob } from "@/lib/ats";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";

export function AtsPanel() {
  const resume = useEditorStore((state) => state.resume);
  const jobDescription = useEditorStore((state) => state.jobDescription);
  const language = useEditorStore((state) => state.settings.language);
  const c = t(language);
  const result = scoreResumeAgainstJob(resume, jobDescription, language);

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">{c.atsScore}</p>
          <p className="text-3xl font-semibold tracking-tight text-slate-900">{result.score}</p>
        </div>
        <div className="text-right text-xs text-slate-500">
          <div>ATS {result.coverage}%</div>
          <div>{c.basics} {result.completeness}%</div>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-gradient-to-r from-accent to-violet-brand" style={{ width: `${result.score}%` }} />
      </div>
      {result.matched.length ? (
        <div>
          <p className="mb-2 text-xs font-medium text-slate-500">{c.matched}</p>
          <div className="flex flex-wrap gap-1.5">
            {result.matched.map((item) => (
              <span key={item} className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-700">
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : null}
      {result.missing.length ? (
        <div>
          <p className="mb-2 text-xs font-medium text-slate-500">{c.missing}</p>
          <div className="flex flex-wrap gap-1.5">
            {result.missing.map((item) => (
              <span key={item} className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] text-amber-800">
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : null}
      {result.suggestions.length ? (
        <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
          {result.suggestions.map((item) => (
            <li key={item} className="rounded-lg bg-slate-50 px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
