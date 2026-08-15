import { z } from "zod";
import { EMPTY_RESUME, type Resume } from "./types";

const workSchema = z.object({
  id: z.string(),
  company: z.string(),
  title: z.string(),
  location: z.string().optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().default(""),
  current: z.boolean().optional().default(false),
  highlights: z.array(z.string()).optional().default([]),
});

const educationSchema = z.object({
  id: z.string(),
  school: z.string(),
  degree: z.string().optional().default(""),
  major: z.string().optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().default(""),
  details: z.string().optional().default(""),
});

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string().optional().default(""),
  url: z.string().optional().default(""),
  startDate: z.string().optional().default(""),
  endDate: z.string().optional().default(""),
  highlights: z.array(z.string()).optional().default([]),
});

export const resumeSchema = z.object({
  id: z.string().optional().default("imported"),
  locale: z.enum(["zh", "en"]).optional().default("zh"),
  updatedAt: z.string().optional().default(new Date().toISOString()),
  basics: z.object({
    name: z.string().optional().default(""),
    headline: z.string().optional().default(""),
    email: z.string().optional().default(""),
    phone: z.string().optional().default(""),
    location: z.string().optional().default(""),
    website: z.string().optional().default(""),
    github: z.string().optional().default(""),
    linkedin: z.string().optional().default(""),
    summary: z.string().optional().default(""),
  }),
  work: z.array(workSchema).optional().default([]),
  education: z.array(educationSchema).optional().default([]),
  projects: z.array(projectSchema).optional().default([]),
  skills: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        keywords: z.array(z.string()).optional().default([]),
      }),
    )
    .optional()
    .default([]),
  certifications: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        issuer: z.string().optional().default(""),
        date: z.string().optional().default(""),
      }),
    )
    .optional()
    .default([]),
  languages: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        level: z.string().optional().default(""),
      }),
    )
    .optional()
    .default([]),
});

export function parseResumeJson(raw: unknown): Resume {
  const parsed = resumeSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid resume JSON");
  }
  return parsed.data as Resume;
}

export function safeParseResumeJson(raw: unknown): Resume {
  try {
    return parseResumeJson(raw);
  } catch {
    return { ...EMPTY_RESUME, id: "invalid", updatedAt: new Date().toISOString() };
  }
}
