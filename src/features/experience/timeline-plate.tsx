import { getLocale, getTranslations } from "next-intl/server";
import { Plate } from "@/components/ui/plate";
import { TimeBars } from "@/components/ui/time-bars";
import { education, roles } from "@/content/experience";
import { formatPeriod } from "@/lib/dates";

const SINCE = 2020;

// The section title comes before its first role: that one is lit for both.
const litOn = (i: number) => (i === 0 ? "experience experience:0" : `experience:${i}`);
export const timelineKeys = ["experience", ...roles.map((_, i) => `experience:${i}`), "experience:edu"];

// The plate next to the experience list: every role on one time axis. It is one
// sheet for the whole section, so only the highlight moves from role to role.
export async function TimelinePlate() {
  const locale = await getLocale();
  const t = await getTranslations("experience");
  const common = await getTranslations("common");

  const entries = [
    ...roles.map((role, i) => ({
      on: litOn(i),
      label: role.org,
      periods: [role.period],
      title: role.org,
      note: `${role.title[locale]}, ${formatPeriod(role.period, locale, common("present"))}`,
    })),
    {
      on: "experience:edu",
      label: t("education"),
      periods: education.map((degree) => degree.period),
      title: t("school"),
      note: education.map((degree) => degree.title[locale]).join(", "),
    },
  ];

  return (
    <Plate
      label={`${SINCE} – ${new Date().getUTCFullYear()}`}
      foot={
        <div className="grid">
          {entries.map((entry) => (
            <div
              key={entry.on}
              data-lit-on={entry.on}
              className="opacity-0 transition-opacity duration-150 [grid-area:1/1] data-lit:opacity-100 data-lit:delay-100"
            >
              <p className="font-semibold">{entry.title}</p>
              <p className="mt-1 text-sm leading-snug text-plan-line/75">{entry.note}</p>
            </div>
          ))}
        </div>
      }
    >
      <TimeBars since={SINCE} rows={entries} />
    </Plate>
  );
}
