import type { Resume, ResumeSettings } from "@/lib/types";
import { BulletList, ContactLine, Section, formatRange, labels } from "./shared";

export function ModernTemplate({ resume, settings }: { resume: Resume; settings: ResumeSettings }) {
  const l = labels(settings);
  const color = settings.themeColor;

  return (
    <article className="resume-sheet resume-modern" style={{ fontSize: `${settings.fontSize}pt` }}>
      <header className="resume-modern-header" style={{ borderColor: color }}>
        <div>
          <h1>{resume.basics.name || "Your Name"}</h1>
          {resume.basics.headline ? <p className="resume-headline">{resume.basics.headline}</p> : null}
        </div>
        <ContactLine resume={resume} />
      </header>

      {resume.basics.summary ? (
        <Section title={l.summary} color={color} variant="bar">
          <p className="resume-summary">{resume.basics.summary}</p>
        </Section>
      ) : null}

      {resume.work.length ? (
        <Section title={l.work} color={color} variant="bar">
          {resume.work.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong>{item.title}</strong>
                <span>{formatRange(item.startDate, item.endDate, item.current, l.present)}</span>
              </div>
              <div className="resume-sub" style={{ color }}>
                {item.company}
                {item.location ? ` · ${item.location}` : ""}
              </div>
              <BulletList items={item.highlights} />
            </div>
          ))}
        </Section>
      ) : null}

      {resume.projects.length ? (
        <Section title={l.projects} color={color} variant="bar">
          {resume.projects.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong>{item.name}</strong>
                <span>{item.url}</span>
              </div>
              {item.role ? <div className="resume-sub">{item.role}</div> : null}
              <BulletList items={item.highlights} />
            </div>
          ))}
        </Section>
      ) : null}

      {resume.education.length ? (
        <Section title={l.education} color={color} variant="bar">
          {resume.education.map((item) => (
            <div key={item.id} className="resume-row resume-block">
              <div>
                <strong>{item.school}</strong>
                <div className="resume-sub">{[item.degree, item.major, item.details].filter(Boolean).join(" · ")}</div>
              </div>
              <span>{formatRange(item.startDate, item.endDate, false, l.present)}</span>
            </div>
          ))}
        </Section>
      ) : null}

      {resume.skills.length ? (
        <Section title={l.skills} color={color} variant="bar">
          {resume.skills.map((group) => (
            <p key={group.id} className="resume-skill-line">
              <strong>{group.name}：</strong>
              {group.keywords.join(" / ")}
            </p>
          ))}
        </Section>
      ) : null}

      {resume.languages.length ? (
        <Section title={l.languages} color={color} variant="bar">
          <p className="resume-skill-line">
            {resume.languages.map((item) => `${item.name} · ${item.level}`).join("  |  ")}
          </p>
        </Section>
      ) : null}
    </article>
  );
}
