"use client";

import { Plus, Trash2 } from "lucide-react";
import { createId } from "@/lib/id";
import { t } from "@/lib/i18n";
import { useEditorStore } from "@/lib/store";
import type {
  CertificationItem,
  EducationItem,
  LanguageItem,
  ProjectItem,
  SkillGroup,
  WorkItem,
} from "@/lib/types";
import { Field, TextArea, TextInput } from "../ui/Field";

function SectionHead({
  title,
  onAdd,
  addLabel,
}: {
  title: string;
  onAdd?: () => void;
  addLabel?: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {onAdd ? (
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-xs text-white hover:bg-slate-700"
        >
          <Plus className="h-3 w-3" />
          {addLabel}
        </button>
      ) : null}
    </div>
  );
}

function Card({ children, onRemove, removeLabel }: { children: React.ReactNode; onRemove: () => void; removeLabel: string }) {
  return (
    <div className="relative space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-2 top-2 rounded-md p-1 text-slate-400 hover:bg-white hover:text-rose-600"
        aria-label={removeLabel}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
      {children}
    </div>
  );
}

export function ResumeForm() {
  const resume = useEditorStore((state) => state.resume);
  const setResume = useEditorStore((state) => state.setResume);
  const patchBasics = useEditorStore((state) => state.patchBasics);
  const language = useEditorStore((state) => state.settings.language);
  const c = t(language);

  return (
    <div className="space-y-8">
      <section>
        <SectionHead title={c.basics} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={c.name}>
            <TextInput value={resume.basics.name} onChange={(e) => patchBasics({ name: e.target.value })} />
          </Field>
          <Field label={c.headline}>
            <TextInput value={resume.basics.headline} onChange={(e) => patchBasics({ headline: e.target.value })} />
          </Field>
          <Field label={c.email}>
            <TextInput value={resume.basics.email} onChange={(e) => patchBasics({ email: e.target.value })} />
          </Field>
          <Field label={c.phone}>
            <TextInput value={resume.basics.phone} onChange={(e) => patchBasics({ phone: e.target.value })} />
          </Field>
          <Field label={c.location}>
            <TextInput value={resume.basics.location} onChange={(e) => patchBasics({ location: e.target.value })} />
          </Field>
          <Field label={c.website}>
            <TextInput value={resume.basics.website} onChange={(e) => patchBasics({ website: e.target.value })} />
          </Field>
          <Field label={c.github}>
            <TextInput value={resume.basics.github} onChange={(e) => patchBasics({ github: e.target.value })} />
          </Field>
          <Field label={c.linkedin}>
            <TextInput value={resume.basics.linkedin} onChange={(e) => patchBasics({ linkedin: e.target.value })} />
          </Field>
        </div>
      </section>

      <section>
        <SectionHead title={c.summary} />
        <TextArea
          rows={5}
          value={resume.basics.summary}
          onChange={(e) => patchBasics({ summary: e.target.value })}
        />
      </section>

      <section className="space-y-3">
        <SectionHead
          title={c.work}
          addLabel={c.add}
          onAdd={() =>
            setResume({
              ...resume,
              work: [
                ...resume.work,
                {
                  id: createId("work"),
                  company: "",
                  title: "",
                  location: "",
                  startDate: "",
                  endDate: "",
                  current: false,
                  highlights: [""],
                } satisfies WorkItem,
              ],
            })
          }
        />
        {resume.work.map((item, index) => (
          <Card
            key={item.id}
            removeLabel={c.remove}
            onRemove={() => setResume({ ...resume, work: resume.work.filter((row) => row.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={c.title}>
                <TextInput
                  value={item.title}
                  onChange={(e) => {
                    const work = resume.work.map((row, i) => (i === index ? { ...row, title: e.target.value } : row));
                    setResume({ ...resume, work });
                  }}
                />
              </Field>
              <Field label={c.company}>
                <TextInput
                  value={item.company}
                  onChange={(e) => {
                    const work = resume.work.map((row, i) => (i === index ? { ...row, company: e.target.value } : row));
                    setResume({ ...resume, work });
                  }}
                />
              </Field>
              <Field label={c.location}>
                <TextInput
                  value={item.location}
                  onChange={(e) => {
                    const work = resume.work.map((row, i) => (i === index ? { ...row, location: e.target.value } : row));
                    setResume({ ...resume, work });
                  }}
                />
              </Field>
              <Field label={c.start}>
                <TextInput
                  value={item.startDate}
                  placeholder="2024-03"
                  onChange={(e) => {
                    const work = resume.work.map((row, i) => (i === index ? { ...row, startDate: e.target.value } : row));
                    setResume({ ...resume, work });
                  }}
                />
              </Field>
              <Field label={c.end}>
                <TextInput
                  value={item.endDate}
                  disabled={item.current}
                  onChange={(e) => {
                    const work = resume.work.map((row, i) => (i === index ? { ...row, endDate: e.target.value } : row));
                    setResume({ ...resume, work });
                  }}
                />
              </Field>
              <label className="flex items-end gap-2 pb-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(e) => {
                    const work = resume.work.map((row, i) => (i === index ? { ...row, current: e.target.checked } : row));
                    setResume({ ...resume, work });
                  }}
                />
                {c.present}
              </label>
            </div>
            <Field label={c.highlights}>
              <TextArea
                rows={5}
                value={item.highlights.join("\n")}
                onChange={(e) => {
                  const work = resume.work.map((row, i) =>
                    i === index ? { ...row, highlights: e.target.value.split("\n") } : row,
                  );
                  setResume({ ...resume, work });
                }}
              />
            </Field>
          </Card>
        ))}
      </section>

      <section className="space-y-3">
        <SectionHead
          title={c.projects}
          addLabel={c.add}
          onAdd={() =>
            setResume({
              ...resume,
              projects: [
                ...resume.projects,
                {
                  id: createId("proj"),
                  name: "",
                  role: "",
                  url: "",
                  startDate: "",
                  endDate: "",
                  highlights: [""],
                } satisfies ProjectItem,
              ],
            })
          }
        />
        {resume.projects.map((item, index) => (
          <Card
            key={item.id}
            removeLabel={c.remove}
            onRemove={() => setResume({ ...resume, projects: resume.projects.filter((row) => row.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={c.project}>
                <TextInput
                  value={item.name}
                  onChange={(e) => {
                    const projects = resume.projects.map((row, i) => (i === index ? { ...row, name: e.target.value } : row));
                    setResume({ ...resume, projects });
                  }}
                />
              </Field>
              <Field label={c.role}>
                <TextInput
                  value={item.role}
                  onChange={(e) => {
                    const projects = resume.projects.map((row, i) => (i === index ? { ...row, role: e.target.value } : row));
                    setResume({ ...resume, projects });
                  }}
                />
              </Field>
              <Field label={c.url} className="sm:col-span-2">
                <TextInput
                  value={item.url}
                  onChange={(e) => {
                    const projects = resume.projects.map((row, i) => (i === index ? { ...row, url: e.target.value } : row));
                    setResume({ ...resume, projects });
                  }}
                />
              </Field>
            </div>
            <Field label={c.highlights}>
              <TextArea
                value={item.highlights.join("\n")}
                onChange={(e) => {
                  const projects = resume.projects.map((row, i) =>
                    i === index ? { ...row, highlights: e.target.value.split("\n") } : row,
                  );
                  setResume({ ...resume, projects });
                }}
              />
            </Field>
          </Card>
        ))}
      </section>

      <section className="space-y-3">
        <SectionHead
          title={c.education}
          addLabel={c.add}
          onAdd={() =>
            setResume({
              ...resume,
              education: [
                ...resume.education,
                {
                  id: createId("edu"),
                  school: "",
                  degree: "",
                  major: "",
                  startDate: "",
                  endDate: "",
                  details: "",
                } satisfies EducationItem,
              ],
            })
          }
        />
        {resume.education.map((item, index) => (
          <Card
            key={item.id}
            removeLabel={c.remove}
            onRemove={() => setResume({ ...resume, education: resume.education.filter((row) => row.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={c.school}>
                <TextInput
                  value={item.school}
                  onChange={(e) => {
                    const education = resume.education.map((row, i) => (i === index ? { ...row, school: e.target.value } : row));
                    setResume({ ...resume, education });
                  }}
                />
              </Field>
              <Field label={c.degree}>
                <TextInput
                  value={item.degree}
                  onChange={(e) => {
                    const education = resume.education.map((row, i) => (i === index ? { ...row, degree: e.target.value } : row));
                    setResume({ ...resume, education });
                  }}
                />
              </Field>
              <Field label={c.major}>
                <TextInput
                  value={item.major}
                  onChange={(e) => {
                    const education = resume.education.map((row, i) => (i === index ? { ...row, major: e.target.value } : row));
                    setResume({ ...resume, education });
                  }}
                />
              </Field>
              <Field label={c.details}>
                <TextInput
                  value={item.details}
                  onChange={(e) => {
                    const education = resume.education.map((row, i) => (i === index ? { ...row, details: e.target.value } : row));
                    setResume({ ...resume, education });
                  }}
                />
              </Field>
              <Field label={c.start}>
                <TextInput
                  value={item.startDate}
                  onChange={(e) => {
                    const education = resume.education.map((row, i) =>
                      i === index ? { ...row, startDate: e.target.value } : row,
                    );
                    setResume({ ...resume, education });
                  }}
                />
              </Field>
              <Field label={c.end}>
                <TextInput
                  value={item.endDate}
                  onChange={(e) => {
                    const education = resume.education.map((row, i) => (i === index ? { ...row, endDate: e.target.value } : row));
                    setResume({ ...resume, education });
                  }}
                />
              </Field>
            </div>
          </Card>
        ))}
      </section>

      <section className="space-y-3">
        <SectionHead
          title={c.skills}
          addLabel={c.add}
          onAdd={() =>
            setResume({
              ...resume,
              skills: [...resume.skills, { id: createId("skill"), name: "", keywords: [] } satisfies SkillGroup],
            })
          }
        />
        {resume.skills.map((item, index) => (
          <Card
            key={item.id}
            removeLabel={c.remove}
            onRemove={() => setResume({ ...resume, skills: resume.skills.filter((row) => row.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={c.group}>
                <TextInput
                  value={item.name}
                  onChange={(e) => {
                    const skills = resume.skills.map((row, i) => (i === index ? { ...row, name: e.target.value } : row));
                    setResume({ ...resume, skills });
                  }}
                />
              </Field>
              <Field label={c.keywords}>
                <TextInput
                  value={item.keywords.join(", ")}
                  onChange={(e) => {
                    const skills = resume.skills.map((row, i) =>
                      i === index
                        ? { ...row, keywords: e.target.value.split(/[,，]/).map((part) => part.trim()).filter(Boolean) }
                        : row,
                    );
                    setResume({ ...resume, skills });
                  }}
                />
              </Field>
            </div>
          </Card>
        ))}
      </section>

      <section className="space-y-3">
        <SectionHead
          title={c.certifications}
          addLabel={c.add}
          onAdd={() =>
            setResume({
              ...resume,
              certifications: [
                ...resume.certifications,
                { id: createId("cert"), name: "", issuer: "", date: "" } satisfies CertificationItem,
              ],
            })
          }
        />
        {resume.certifications.map((item, index) => (
          <Card
            key={item.id}
            removeLabel={c.remove}
            onRemove={() =>
              setResume({ ...resume, certifications: resume.certifications.filter((row) => row.id !== item.id) })
            }
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label={c.project}>
                <TextInput
                  value={item.name}
                  onChange={(e) => {
                    const certifications = resume.certifications.map((row, i) =>
                      i === index ? { ...row, name: e.target.value } : row,
                    );
                    setResume({ ...resume, certifications });
                  }}
                />
              </Field>
              <Field label={c.issuer}>
                <TextInput
                  value={item.issuer}
                  onChange={(e) => {
                    const certifications = resume.certifications.map((row, i) =>
                      i === index ? { ...row, issuer: e.target.value } : row,
                    );
                    setResume({ ...resume, certifications });
                  }}
                />
              </Field>
              <Field label={c.date}>
                <TextInput
                  value={item.date}
                  onChange={(e) => {
                    const certifications = resume.certifications.map((row, i) =>
                      i === index ? { ...row, date: e.target.value } : row,
                    );
                    setResume({ ...resume, certifications });
                  }}
                />
              </Field>
            </div>
          </Card>
        ))}
      </section>

      <section className="space-y-3">
        <SectionHead
          title={c.languages}
          addLabel={c.add}
          onAdd={() =>
            setResume({
              ...resume,
              languages: [...resume.languages, { id: createId("lang"), name: "", level: "" } satisfies LanguageItem],
            })
          }
        />
        {resume.languages.map((item, index) => (
          <Card
            key={item.id}
            removeLabel={c.remove}
            onRemove={() => setResume({ ...resume, languages: resume.languages.filter((row) => row.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={c.languageName}>
                <TextInput
                  value={item.name}
                  onChange={(e) => {
                    const languages = resume.languages.map((row, i) => (i === index ? { ...row, name: e.target.value } : row));
                    setResume({ ...resume, languages });
                  }}
                />
              </Field>
              <Field label={c.level}>
                <TextInput
                  value={item.level}
                  onChange={(e) => {
                    const languages = resume.languages.map((row, i) => (i === index ? { ...row, level: e.target.value } : row));
                    setResume({ ...resume, languages });
                  }}
                />
              </Field>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
