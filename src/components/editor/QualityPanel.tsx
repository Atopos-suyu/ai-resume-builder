"use client";

import { buildQualityReport } from "@/lib/quality";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";

export function QualityPanel() {
  const resume = useEditorStore((state) => state.resume);
  const pageOverflow = useEditorStore((state) => state.pageOverflow);
  const language = useEditorStore((state) => state.settings.language);
  const c = t(language);
  const report = buildQualityReport(resume, language);

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">{c.quality}</p>
          <p className="text-3xl font-semibold tracking-tight text-slate-900">{report.score}</p>
        </div>
        <p className="text-xs text-slate-500">
          {report.passed}/{report.total}
        </p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-slate-900" style={{ width: `${report.score}%` }} />
      </div>
      <p className={`rounded-lg px-3 py-2 text-xs ${pageOverflow ? "bg-amber-50 text-amber-800" : "bg-emerald-50 text-emerald-800"}`}>
        {pageOverflow ? c.overflow : c.onePage}
      </p>
      <ul className="space-y-2">
        {report.checks.map((check) => (
          <li key={check.id} className="flex items-start gap-2 text-xs leading-5 text-slate-600">
            <span className={check.ok ? "text-emerald-600" : "text-amber-600"}>{check.ok ? "●" : "○"}</span>
            {check.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
