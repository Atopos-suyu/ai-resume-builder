import type { Resume, ResumeSettings } from "@/lib/types";
import { BulletList, ContactLine, Section, formatRange, labels } from "./shared";

export function ClassicTemplate({ resume, settings }: { resume: Resume; settings: ResumeSettings }) {
  const l = labels(settings);
  const color = settings.themeColor;

  return (
    <article className="resume-sheet resume-classic" style={{ fontSize: `${settings.fontSize}pt` }}>
      <header>
        <h1>{resume.basics.name || "Your Name"}</h1>
        {resume.basics.headline ? <p className="resume-headline">{resume.basics.headline}</p> : null}
        <ContactLine resume={resume} />
      </header>

      {resume.basics.summary ? (
        <Section title={l.summary} color={color}>
          <p className="resume-summary">{resume.basics.summary}</p>
        </Section>
      ) : null}

      {resume.work.length ? (
        <Section title={l.work} color={color}>
          {resume.work.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong>
                  {item.title}
                  {item.company ? ` · ${item.company}` : ""}
                </strong>
                <span>{formatRange(item.startDate, item.endDate, item.current, l.present)}</span>
              </div>
              {item.location ? <div className="resume-sub">{item.location}</div> : null}
              <BulletList items={item.highlights} />
            </div>
          ))}
        </Section>
      ) : null}

      {resume.projects.length ? (
        <Section title={l.projects} color={color}>
          {resume.projects.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong>
                  {item.name}
                  {item.role ? ` · ${item.role}` : ""}
                </strong>
                <span>{formatRange(item.startDate, item.endDate, false, l.present)}</span>
              </div>
              {item.url ? <div className="resume-sub">{item.url}</div> : null}
              <BulletList items={item.highlights} />
            </div>
          ))}
        </Section>
      ) : null}

      {resume.education.length ? (
        <Section title={l.education} color={color}>
          {resume.education.map((item) => (
            <div key={item.id} className="resume-block">
              <div className="resume-row">
                <strong>
                  {item.school}
                  {[item.degree, item.major].filter(Boolean).length
                    ? ` · ${[item.degree, item.major].filter(Boolean).join(" · ")}`
                    : ""}
                </strong>
                <span>{formatRange(item.startDate, item.endDate, false, l.present)}</span>
              </div>
              {item.details ? <div className="resume-sub">{item.details}</div> : null}
            </div>
          ))}
        </Section>
      ) : null}

      {resume.skills.length ? (
        <Section title={l.skills} color={color}>
          {resume.skills.map((group) => (
            <p key={group.id} className="resume-skill-line">
              <strong>{group.name}：</strong>
              {group.keywords.join(" · ")}
            </p>
          ))}
        </Section>
      ) : null}

      {resume.certifications.length ? (
        <Section title={l.certifications} color={color}>
          {resume.certifications.map((item) => (
            <p key={item.id} className="resume-skill-line">
              {item.name}
              {item.issuer ? ` · ${item.issuer}` : ""}
              {item.date ? ` · ${item.date}` : ""}
            </p>
          ))}
        </Section>
      ) : null}

      {resume.languages.length ? (
        <Section title={l.languages} color={color}>
          <p className="resume-skill-line">
            {resume.languages.map((item) => `${item.name}（${item.level}）`).join("  ·  ")}
          </p>
        </Section>
      ) : null}
    </article>
  );
}
