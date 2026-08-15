import type { Resume, ResumeSettings } from "@/lib/types";
import { BulletList, ContactLine, Section, formatRange, labels } from "./shared";

export function ElegantTemplate({ resume, settings }: { resume: Resume; settings: ResumeSettings }) {
  const l = labels(settings);
  const color = settings.themeColor;

  return (
    <article className="resume-sheet resume-elegant" style={{ fontSize: `${settings.fontSize}pt` }}>
      <header className="text-center">
        <h1 className="tracking-[0.18em] uppercase">{resume.basics.name || "Your Name"}</h1>
        {resume.basics.headline ? <p className="resume-headline italic">{resume.basics.headline}</p> : null}
        <div className="mx-auto mt-2 h-px w-24" style={{ background: color }} />
        <ContactLine resume={resume} />
      </header>

      {resume.basics.summary ? (
        <Section title={l.summary} color={color} variant="plain">
          <p className="resume-summary text-center">{resume.basics.summary}</p>
        </Section>
      ) : null}

      {resume.work.length ? (
        <Section title={l.work} color={color} variant="plain">
          {resume.work.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong className="uppercase tracking-wide">
                  {item.company}
                  {item.title ? ` — ${item.title}` : ""}
                </strong>
                <span className="italic">{formatRange(item.startDate, item.endDate, item.current, l.present)}</span>
              </div>
              <BulletList items={item.highlights} />
            </div>
          ))}
        </Section>
      ) : null}

      {resume.projects.length ? (
        <Section title={l.projects} color={color} variant="plain">
          {resume.projects.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong>{item.name}</strong>
                <span className="italic">{item.role}</span>
              </div>
              <BulletList items={item.highlights} />
            </div>
          ))}
        </Section>
      ) : null}

      {resume.education.length ? (
        <Section title={l.education} color={color} variant="plain">
          {resume.education.map((item) => (
            <div key={item.id} className="resume-row resume-block">
              <strong>
                {item.school}
                {item.major ? ` · ${item.major}` : ""}
              </strong>
              <span className="italic">{formatRange(item.startDate, item.endDate, false, l.present)}</span>
            </div>
          ))}
        </Section>
      ) : null}

      {resume.skills.length ? (
        <Section title={l.skills} color={color} variant="plain">
          {resume.skills.map((group) => (
            <p key={group.id} className="resume-skill-line text-center">
              {group.keywords.join("  ·  ")}
            </p>
          ))}
        </Section>
      ) : null}
    </article>
  );
}
