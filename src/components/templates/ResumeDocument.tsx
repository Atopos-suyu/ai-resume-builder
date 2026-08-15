import type { Resume, ResumeSettings } from "@/lib/types";
import { ClassicTemplate } from "./ClassicTemplate";
import { ElegantTemplate } from "./ElegantTemplate";
import { ModernTemplate } from "./ModernTemplate";

export function ResumeDocument({ resume, settings }: { resume: Resume; settings: ResumeSettings }) {
  if (settings.template === "modern") {
    return <ModernTemplate resume={resume} settings={settings} />;
  }
  if (settings.template === "elegant") {
    return <ElegantTemplate resume={resume} settings={settings} />;
  }
  return <ClassicTemplate resume={resume} settings={settings} />;
}
