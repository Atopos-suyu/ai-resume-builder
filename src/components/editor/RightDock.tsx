"use client";

import { useState } from "react";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";
import { AiPanel } from "./AiPanel";
import { ApplyKit } from "./ApplyKit";
import { AtsPanel } from "./AtsPanel";
import { QualityPanel } from "./QualityPanel";

const TABS = ["ats", "quality", "kit", "ai"] as const;

export function RightDock() {
  const language = useEditorStore((state) => state.settings.language);
  const c = t(language);
  const [tab, setTab] = useState<(typeof TABS)[number]>("ats");
  const labels = {
    ats: c.atsScore,
    quality: c.checklist,
    kit: c.applyKit,
    ai: c.aiAssistant,
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1">
        {TABS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-lg px-1 py-1.5 text-[11px] ${tab === id ? "bg-white font-semibold text-slate-900 shadow-sm" : "text-slate-500"}`}
          >
            {labels[id]}
          </button>
        ))}
      </div>
      {tab === "ats" ? <AtsPanel /> : null}
      {tab === "quality" ? <QualityPanel /> : null}
      {tab === "kit" ? <ApplyKit /> : null}
      {tab === "ai" ? <AiPanel /> : null}
    </section>
  );
}
