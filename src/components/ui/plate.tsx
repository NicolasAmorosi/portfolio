import type { ReactNode } from "react";

// A blueprint sheet for the side panel: sheet label, drawing, and a ruled
// title block at the foot. Every sheet fills its slot, so they share one size.
// `foot` replaces the title and note when the block itself changes with the reading.
type Foot = { title: string; note?: string; foot?: never } | { foot: ReactNode; title?: never; note?: never };

export function Plate({ label, title, note, foot, children }: { label: string; children: ReactNode } & Foot) {
  return (
    <div className="plate-grid flex h-full flex-col overflow-hidden rounded-[6px] text-plan-line">
      <p className="px-4 pt-3 font-mono text-xs text-plan-line/70">{label}</p>
      <div className="flex flex-1 flex-col justify-center px-4 py-4">{children}</div>
      <div className="border-t border-plan-line/25 px-4 py-3">
        {foot ?? (
          <>
            <p className="font-semibold">{title}</p>
            {note ? <p className="mt-1 text-sm leading-snug text-plan-line/75">{note}</p> : null}
          </>
        )}
      </div>
    </div>
  );
}
