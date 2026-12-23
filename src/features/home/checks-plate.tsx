import { getTranslations } from "next-intl/server";
import { Plate } from "@/components/ui/plate";

// The plate next to "How I work": the checks this very site runs on every push
// (.github/workflows/ci.yml), as an example anyone can open.
const checks = [
  { command: "pnpm lint", key: "lint" },
  { command: "pnpm typecheck", key: "types" },
  { command: "pnpm test", key: "unit" },
  { command: "pnpm test:e2e", key: "e2e" },
] as const;

export async function ChecksPlate() {
  const t = await getTranslations("plates.checks");
  return (
    <Plate label=".github/workflows/ci.yml" title={t("title")} note={t("note")}>
      <ol className="flex flex-1 flex-col justify-evenly">
        {checks.map((check) => (
          <li key={check.key} className="border-t border-plan-line/25 pt-3 first:border-t-0">
            <p className="font-mono text-sm">{check.command}</p>
            <p className="mt-1 text-sm leading-snug text-plan-line/75">{t(check.key)}</p>
          </li>
        ))}
      </ol>
    </Plate>
  );
}
