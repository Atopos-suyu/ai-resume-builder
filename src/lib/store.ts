"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createId } from "./id";
import { SAMPLE_AI_ENGINEER } from "./samples";
import {
  EMPTY_RESUME,
  type AiProviderSettings,
  type Locale,
  type Resume,
  type ResumeDraft,
  type ResumeSettings,
} from "./types";

type EditorState = {
  resume: Resume;
  settings: ResumeSettings;
  ai: AiProviderSettings;
  jobDescription: string;
  targetCompany: string;
  targetRole: string;
  coverLetter: string;
  emailDraft: string;
  interviewBrief: string;
  drafts: ResumeDraft[];
  activeDraftId: string;
  pageOverflow: boolean;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setResume: (resume: Resume) => void;
  patchBasics: (patch: Partial<Resume["basics"]>) => void;
  setJobDescription: (value: string) => void;
  setTarget: (patch: { company?: string; role?: string }) => void;
  setKit: (patch: Partial<Pick<EditorState, "coverLetter" | "emailDraft" | "interviewBrief">>) => void;
  setSettings: (patch: Partial<ResumeSettings>) => void;
  setAi: (patch: Partial<AiProviderSettings>) => void;
  setLocale: (locale: Locale) => void;
  setPageOverflow: (value: boolean) => void;
  reset: () => void;
  loadSample: (resume?: Resume) => void;
  saveDraft: (name?: string) => void;
  switchDraft: (id: string) => void;
  duplicateDraft: () => void;
  deleteDraft: (id: string) => void;
  renameDraft: (id: string, name: string) => void;
  importShared: (input: {
    resume: Resume;
    settings?: Partial<ResumeSettings>;
    jobDescription?: string;
    targetCompany?: string;
    targetRole?: string;
    coverLetter?: string;
  }) => void;
};

const defaultSettings: ResumeSettings = {
  template: "classic",
  themeColor: "#0f766e",
  fontSize: 10.5,
  language: "zh",
};

const defaultAi: AiProviderSettings = {
  apiKey: "",
  baseUrl: "https://api.deepseek.com/v1",
  model: "deepseek-chat",
};

function touch(resume: Resume): Resume {
  return { ...resume, updatedAt: new Date().toISOString() };
}

function draftName(resume: Resume, company: string, role: string) {
  return [resume.basics.name || "未命名", company, role].filter(Boolean).join(" · ") || "未命名草稿";
}

function toDraft(state: {
  resume: Resume;
  jobDescription: string;
  targetCompany: string;
  targetRole: string;
  coverLetter: string;
  emailDraft: string;
  interviewBrief: string;
  activeDraftId: string;
  drafts: ResumeDraft[];
}): ResumeDraft {
  const existing = state.drafts.find((item) => item.id === state.activeDraftId);
  return {
    id: state.activeDraftId || state.resume.id || createId("draft"),
    name: existing?.name || draftName(state.resume, state.targetCompany, state.targetRole),
    resume: state.resume,
    jobDescription: state.jobDescription,
    targetCompany: state.targetCompany,
    targetRole: state.targetRole,
    coverLetter: state.coverLetter,
    emailDraft: state.emailDraft,
    interviewBrief: state.interviewBrief,
    updatedAt: state.resume.updatedAt,
  };
}

function upsertDraft(drafts: ResumeDraft[], draft: ResumeDraft) {
  const index = drafts.findIndex((item) => item.id === draft.id);
  if (index === -1) return [...drafts, draft];
  const next = drafts.slice();
  next[index] = draft;
  return next;
}

function applyDraft(draft: ResumeDraft) {
  return {
    resume: draft.resume,
    jobDescription: draft.jobDescription,
    targetCompany: draft.targetCompany,
    targetRole: draft.targetRole,
    coverLetter: draft.coverLetter,
    emailDraft: draft.emailDraft,
    interviewBrief: draft.interviewBrief,
    activeDraftId: draft.id,
  };
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set, get) => ({
      resume: EMPTY_RESUME,
      settings: defaultSettings,
      ai: defaultAi,
      jobDescription: "",
      targetCompany: "",
      targetRole: "",
      coverLetter: "",
      emailDraft: "",
      interviewBrief: "",
      drafts: [],
      activeDraftId: "draft",
      pageOverflow: false,
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      setResume: (resume) =>
        set((state) => {
          const next = touch(resume);
          const current = { ...state, resume: next };
          return { resume: next, drafts: upsertDraft(state.drafts, toDraft(current)) };
        }),
      patchBasics: (patch) => get().setResume({ ...get().resume, basics: { ...get().resume.basics, ...patch } }),
      setJobDescription: (jobDescription) =>
        set((state) => ({
          jobDescription,
          drafts: upsertDraft(state.drafts, toDraft({ ...state, jobDescription })),
        })),
      setTarget: (patch) =>
        set((state) => {
          const targetCompany = patch.company ?? state.targetCompany;
          const targetRole = patch.role ?? state.targetRole;
          return {
            targetCompany,
            targetRole,
            drafts: upsertDraft(state.drafts, toDraft({ ...state, targetCompany, targetRole })),
          };
        }),
      setKit: (patch) =>
        set((state) => {
          const next = { ...state, ...patch };
          return { ...patch, drafts: upsertDraft(state.drafts, toDraft(next)) };
        }),
      setSettings: (patch) => set((state) => ({ settings: { ...state.settings, ...patch } })),
      setAi: (patch) => set((state) => ({ ai: { ...state.ai, ...patch } })),
      setLocale: (locale) =>
        set((state) => ({
          settings: { ...state.settings, language: locale },
          resume: touch({ ...state.resume, locale }),
        })),
      setPageOverflow: (pageOverflow) => set({ pageOverflow }),
      reset: () => {
        const resume = { ...EMPTY_RESUME, id: createId("resume"), updatedAt: new Date().toISOString() };
        set((state) => {
          const next = {
            ...state,
            resume,
            jobDescription: "",
            targetCompany: "",
            targetRole: "",
            coverLetter: "",
            emailDraft: "",
            interviewBrief: "",
          };
          return { ...applyDraft(toDraft(next)), drafts: upsertDraft(state.drafts, toDraft(next)) };
        });
      },
      loadSample: (resume = SAMPLE_AI_ENGINEER) => {
        const nextResume = { ...resume, id: createId("resume"), updatedAt: new Date().toISOString() };
        set((state) => {
          const next = {
            ...state,
            resume: nextResume,
            settings: { ...defaultSettings, language: resume.locale },
          };
          return {
            resume: nextResume,
            settings: next.settings,
            drafts: upsertDraft(state.drafts, toDraft(next)),
          };
        });
      },
      saveDraft: (name) =>
        set((state) => {
          const id = createId("draft");
          const draft: ResumeDraft = {
            ...toDraft({ ...state, activeDraftId: id, drafts: [] }),
            id,
            name: name || draftName(state.resume, state.targetCompany, state.targetRole),
          };
          return { drafts: [...state.drafts, draft], activeDraftId: id };
        }),
      switchDraft: (id) =>
        set((state) => {
          const draft = state.drafts.find((item) => item.id === id);
          if (!draft) return state;
          const current = toDraft(state);
          return { ...applyDraft(draft), drafts: upsertDraft(state.drafts, current) };
        }),
      duplicateDraft: () =>
        set((state) => {
          const copy: ResumeDraft = {
            ...toDraft(state),
            id: createId("draft"),
            name: `${toDraft(state).name} 副本`,
            updatedAt: new Date().toISOString(),
          };
          return { drafts: [...upsertDraft(state.drafts, toDraft(state)), copy], ...applyDraft(copy) };
        }),
      deleteDraft: (id) =>
        set((state) => {
          const drafts = state.drafts.filter((item) => item.id !== id);
          if (state.activeDraftId !== id) return { drafts };
          const fallback = drafts[0];
          if (!fallback) return { drafts };
          return { drafts, ...applyDraft(fallback) };
        }),
      renameDraft: (id, name) =>
        set((state) => ({
          drafts: state.drafts.map((item) => (item.id === id ? { ...item, name } : item)),
        })),
      importShared: (input) =>
        set((state) => {
          const resume = touch({ ...input.resume, id: createId("resume") });
          const next = {
            ...state,
            resume,
            jobDescription: input.jobDescription ?? "",
            targetCompany: input.targetCompany ?? "",
            targetRole: input.targetRole ?? "",
            coverLetter: input.coverLetter ?? "",
            activeDraftId: resume.id,
          };
          return {
            ...applyDraft(toDraft(next)),
            settings: { ...state.settings, ...input.settings },
            drafts: upsertDraft(state.drafts, toDraft(next)),
          };
        }),
    }),
    {
      name: "vector-resume-draft",
      partialize: (state) => ({
        resume: state.resume,
        settings: state.settings,
        ai: state.ai,
        jobDescription: state.jobDescription,
        targetCompany: state.targetCompany,
        targetRole: state.targetRole,
        coverLetter: state.coverLetter,
        emailDraft: state.emailDraft,
        interviewBrief: state.interviewBrief,
        drafts: state.drafts,
        activeDraftId: state.activeDraftId,
      }),
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<EditorState>),
        drafts: (persisted as Partial<EditorState>)?.drafts ?? [],
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
