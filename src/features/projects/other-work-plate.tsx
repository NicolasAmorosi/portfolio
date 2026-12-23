import { getLocale, getTranslations } from "next-intl/server";
import { Plate } from "@/components/ui/plate";
import { TimeBars } from "@/components/ui/time-bars";
import { otherWork } from "@/content/profile";

// The plate next to the smaller projects: when each one was built.
export async function OtherWorkPlate() {
  const locale = await getLocale();
  const t = await getTranslations("work");
  return (
    <Plate label={`2023 – ${new Date().getUTCFullYear()}`} title={t("otherTitle")} note={t("otherNote")}>
      <TimeBars since={2023} rows={otherWork.map((work) => ({ label: work.title[locale], periods: [work.period] }))} />
    </Plate>
  );
}
