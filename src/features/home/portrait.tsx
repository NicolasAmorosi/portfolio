import { getTranslations } from "next-intl/server";
import Image from "next/image";
import photo from "@/assets/nicolas-amorosi.jpg";

// The same photo twice, never both on screen: beside the name up to xl (lazy, so
// it isn't fetched while hidden) and as the side plate from there.
export async function Portrait({ className }: { className: string }) {
  const t = await getTranslations("hero");
  return (
    <Image
      src={photo}
      alt={t("photo")}
      placeholder="blur"
      sizes="8.5rem"
      className={`aspect-square rounded-[6px] object-cover xl:hidden ${className}`}
    />
  );
}

export async function PortraitPlate() {
  const t = await getTranslations("plates.glyph");
  return (
    <div className="plate-grid flex h-full flex-col overflow-hidden rounded-[6px] text-plan-line">
      <div className="relative flex-1">
        {/* The largest thing on the first screen, so it loads first; phones get a 32px file.
            Inside <picture>, React doesn't add a preload that phones would never use. */}
        <picture>
          <Image
            src={photo}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            sizes="(min-width: 80rem) 36rem, 1px"
            className="object-cover"
          />
        </picture>
      </div>
      <div className="flex items-center gap-3.5 px-4 py-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-[3px] bg-mark text-[2rem] leading-none font-semibold text-mark-ink">á</span>
        <div>
          <p className="font-semibold">{t("title")}</p>
          <p className="mt-0.5 text-xs leading-snug text-plan-line/75">{t("note")}</p>
        </div>
      </div>
    </div>
  );
}
