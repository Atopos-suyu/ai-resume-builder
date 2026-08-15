"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ResumeDocument } from "@/components/templates/ResumeDocument";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";

export function PreviewPane() {
  const resume = useEditorStore((state) => state.resume);
  const settings = useEditorStore((state) => state.settings);
  const c = t(settings.language);
  const [zoom, setZoom] = useState(0.72);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
        <span>{c.preview}</span>
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-md border border-slate-200 p-1" onClick={() => setZoom((z) => Math.max(0.45, z - 0.05))}>
            <Minus className="h-3 w-3" />
          </button>
          <span>{Math.round(zoom * 100)}%</span>
          <button type="button" className="rounded-md border border-slate-200 p-1" onClick={() => setZoom((z) => Math.min(1.1, z + 0.05))}>
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>
      <div className="preview-scroll flex-1 overflow-auto rounded-2xl bg-[#d7dbe3] p-6">
        <div className="mx-auto origin-top" style={{ width: 794, transform: `scale(${zoom})`, transformOrigin: "top center" }}>
          <div id="resume-paper" className="resume-paper shadow-paper">
            <ResumeDocument resume={resume} settings={settings} />
          </div>
        </div>
      </div>
    </div>
  );
}
