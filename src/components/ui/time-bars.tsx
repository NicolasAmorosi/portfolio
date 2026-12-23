import type { Period } from "@/lib/dates";

// `on`: the reading keys that light this row (see data-lit-on in scroll-spy).
export type TimeRow = { label: string; periods: Period[]; on?: string };

// Periods on one time axis, for the blueprint plates. Built at build time, so
// the dashed "now" line is the deploy date.
export function TimeBars({ since, rows }: { since: number; rows: TimeRow[] }) {
  const months = (value: string) => {
    const [year, month] = value.split("-");
    return (Number(year) - since) * 12 + (month ? Number(month) - 1 : 0);
  };
  const today = new Date();
  const thisYear = today.getUTCFullYear();
  const now = (thisYear - since) * 12 + today.getUTCMonth() + 1;
  const pct = (value: number) => `${(value / (now + 3)) * 100}%`;
  const years = Array.from({ length: thisYear - since + 1 }, (_, i) => since + i);

  return (
    <div>
      <div className="relative h-6 font-mono text-xs text-plan-line/70">
        {years.map((year) => (
          <span key={year} className="absolute top-0" style={{ left: pct((year - since) * 12) }}>
            ’{String(year).slice(2)}
          </span>
        ))}
      </div>
      <div className="relative space-y-3 py-2">
        {years.map((year) => (
          <span key={year} className="absolute inset-y-0 w-px bg-plan-line/15" style={{ left: pct((year - since) * 12) }} />
        ))}
        <span className="absolute inset-y-0 w-px border-l border-dashed border-plan-line/60" style={{ left: pct(now) }} />
        {rows.map((row, i) => (
          <div key={i} data-lit-on={row.on} className="group/row">
            <p className="relative text-xs text-plan-line/75 transition-colors duration-300 group-data-lit/row:text-plan-line">{row.label}</p>
            <div className="relative mt-1 h-2.5">
              {row.periods.map((period) => {
                const start = months(period.from);
                const end = period.to === undefined ? now : months(period.to) + 1;
                return (
                  <span
                    key={period.from}
                    className="absolute inset-y-0 rounded-[2px] bg-plan-line/35 transition-colors duration-300 group-data-lit/row:bg-mark"
                    style={{ left: pct(start), width: pct(end - start) }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
