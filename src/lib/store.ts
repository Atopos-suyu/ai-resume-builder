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
  type ResumeSettings,
} from "./types";

type EditorState = {
  resume: Resume;
  settings: ResumeSettings;
  ai: AiProviderSettings;
  jobDescription: string;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setResume: (resume: Resume) => void;
  patchBasics: (patch: Partial<Resume["basics"]>) => void;
  setJobDescription: (value: string) => void;
  setSettings: (patch: Partial<ResumeSettings>) => void;
  setAi: (patch: Partial<AiProviderSettings>) => void;
  setLocale: (locale: Locale) => void;
  reset: () => void;
  loadSample: (resume?: Resume) => void;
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

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      resume: EMPTY_RESUME,
      settings: defaultSettings,
      ai: defaultAi,
      jobDescription: "",
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      setResume: (resume) => set({ resume: touch(resume) }),
      patchBasics: (patch) =>
        set((state) => ({
          resume: touch({ ...state.resume, basics: { ...state.resume.basics, ...patch } }),
        })),
      setJobDescription: (jobDescription) => set({ jobDescription }),
      setSettings: (patch) => set((state) => ({ settings: { ...state.settings, ...patch } })),
      setAi: (patch) => set((state) => ({ ai: { ...state.ai, ...patch } })),
      setLocale: (locale) =>
        set((state) => ({
          settings: { ...state.settings, language: locale },
          resume: touch({ ...state.resume, locale }),
        })),
      reset: () =>
        set({
          resume: { ...EMPTY_RESUME, id: createId("resume"), updatedAt: new Date().toISOString() },
        }),
      loadSample: (resume = SAMPLE_AI_ENGINEER) =>
        set({
          resume: { ...resume, id: createId("resume"), updatedAt: new Date().toISOString() },
          settings: {
            ...defaultSettings,
            language: resume.locale,
          },
        }),
    }),
    {
      name: "vector-resume-draft",
      partialize: (state) => ({
        resume: state.resume,
        settings: state.settings,
        ai: state.ai,
        jobDescription: state.jobDescription,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
