"use client";

import { Copy, Plus, Trash2 } from "lucide-react";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";

export function DraftLibrary() {
  const drafts = useEditorStore((state) => state.drafts);
  const activeDraftId = useEditorStore((state) => state.activeDraftId);
  const language = useEditorStore((state) => state.settings.language);
  const saveDraft = useEditorStore((state) => state.saveDraft);
  const switchDraft = useEditorStore((state) => state.switchDraft);
  const duplicateDraft = useEditorStore((state) => state.duplicateDraft);
  const deleteDraft = useEditorStore((state) => state.deleteDraft);
  const renameDraft = useEditorStore((state) => state.renameDraft);
  const c = t(language);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{c.draftsLabel}</p>
        <div className="flex gap-2">
          <button type="button" className="inline-flex items-center gap-1 text-xs text-slate-600" onClick={() => saveDraft()}>
            <Plus className="h-3 w-3" />
            {c.newDraft}
          </button>
          <button type="button" className="inline-flex items-center gap-1 text-xs text-slate-600" onClick={() => duplicateDraft()}>
            <Copy className="h-3 w-3" />
            {c.duplicate}
          </button>
        </div>
      </div>
      <div className="space-y-2">
        {drafts.length === 0 ? (
          <p className="text-xs text-slate-400">{c.draftsDesc}</p>
        ) : (
          drafts.map((draft) => (
            <div
              key={draft.id}
              className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${
                draft.id === activeDraftId ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200"
              }`}
            >
              <button type="button" className="min-w-0 flex-1 text-left text-xs" onClick={() => switchDraft(draft.id)}>
                <input
                  className={`w-full bg-transparent outline-none ${draft.id === activeDraftId ? "text-white" : "text-slate-700"}`}
                  value={draft.name}
                  onClick={(event) => event.stopPropagation()}
                  onChange={(event) => renameDraft(draft.id, event.target.value)}
                />
              </button>
              {drafts.length > 1 ? (
                <button
                  type="button"
                  className={draft.id === activeDraftId ? "text-white/70" : "text-slate-400"}
                  onClick={() => deleteDraft(draft.id)}
                  aria-label={c.remove}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
