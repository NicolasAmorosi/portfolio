import { getLocale } from "next-intl/server";
import { Plate } from "@/components/ui/plate";
import type { Project } from "@/content/projects";
import { systems } from "@/content/systems";

// The system as a drawing: its parts from top to bottom, joined by a line.
// ScrollSpy marks the parts whose section is being read (data-lit-on).
export async function SystemPlate({ project, label, note }: { project: Project; label: string; note?: string }) {
  const locale = await getLocale();
  return (
    <Plate label={label} title={project.title[locale]} {...(note ? { note } : {})}>
      <ol className="flex flex-1 flex-col">
        {systems[project.slug].map((part, i) => (
          <li key={part.name.en} className={i === 0 ? "" : "flex flex-1 flex-col"}>
            {i === 0 ? null : <span className="mx-auto min-h-3 w-px flex-1 bg-plan-line/50" />}
            <div data-lit-on={part.on.join(" ")} className="part rounded-[3px] border border-plan-line/50 px-3 py-2">
              <p className="text-sm font-semibold">{part.name[locale]}</p>
              <p className="text-xs opacity-80">{part.note[locale]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Plate>
  );
}
