import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Plate } from "@/components/ui/plate";
import type { Project } from "@/content/projects";
import { GlyphPlate } from "./glyph-plate";
import { SystemPlate } from "./system-plate";

// The side plate for a project row: a readable crop of its screenshot when
// there is one, otherwise its system as a drawing. The foot says what the row
// doesn't: his role and the main tools.
export async function ProjectPlate({ project, label }: { project: Project; label: string }) {
  const locale = await getLocale();
  const screenshot = project.screenshot;
  // Keep a version number on the same line as its name.
  const tools = project.stack.slice(0, 5).map((tool) => tool.replaceAll(" ", "\u00a0"));
  const note = `${project.role[locale]}. ${tools.join(", ")}.`;
  if (project.figure === "encoding") return <GlyphPlate label={label} title={project.title[locale]} note={note} />;
  if (!screenshot) return <SystemPlate project={project} label={label} note={note} />;
  return (
    <Plate label={label} title={project.title[locale]} note={note}>
      <div className="fill-in relative min-h-[17rem] flex-1 overflow-hidden rounded-[4px] ring-1 ring-plan-line/30">
        {(["light", "dark"] as const).map((scheme) => (
          <Image
            key={scheme}
            src={screenshot.detail[locale][scheme]}
            alt=""
            fill
            sizes="27rem"
            className={`only-${scheme} object-cover object-left-top`}
          />
        ))}
      </div>
    </Plate>
  );
}
