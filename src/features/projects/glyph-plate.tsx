import { getTranslations } from "next-intl/server";
import { Plate } from "@/components/ui/plate";

// The plate next to the data migration: an á drawn like a type specimen, with
// the bytes that the old database misread.
export async function GlyphPlate({ label, title, note }: { label: string; title: string; note: string }) {
  const t = await getTranslations("plates.glyph");
  // The word joiner keeps "UTF-8" and "Windows-1252" from breaking at the hyphen.
  const rows = [
    { label: t("codePoint"), value: "U+00E1" },
    { label: t("utf8").replace("-", "-\u2060"), value: "C3 A1" },
    { label: t("misread").replace("-", "-\u2060"), value: "Ã¡" },
  ];

  return (
    <Plate label={label} title={title} note={note}>
      <svg viewBox="0 0 300 230" aria-hidden="true" className="w-full flex-1 text-plan-line">
        <rect x="60" y="12" width="180" height="206" rx="4" className="fill-in fill-mark" />
        <text x="150" y="176" textAnchor="middle" className="fill-in fill-mark-ink text-[176px] font-semibold">
          á
        </text>
        {/* Construction lines: baseline and x-height, past the edges like on a drawing. */}
        <path d="M0 176 H300" pathLength={1} className="draw fill-none stroke-current" />
        <path d="M0 83 H300" pathLength={1} className="draw fill-none stroke-current opacity-60" />
        <path d="M150 0 V230" className="fill-none stroke-current stroke-[0.75] opacity-40" strokeDasharray="3 4" />
      </svg>
      <dl className="mt-5 grid grid-cols-[1fr_1fr_1.3fr] gap-x-3 text-sm">
        {rows.map((row) => (
          <div key={row.value} className="flex flex-col justify-between gap-1">
            <dt className="text-xs leading-snug text-plan-line/75">{row.label}</dt>
            <dd className="font-mono">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Plate>
  );
}
