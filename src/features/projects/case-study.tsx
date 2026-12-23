import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ViewTransition, type ReactNode } from "react";
import { ScrollSpy, type RailItem } from "@/components/ui/scroll-spy";
import { getProject, projects, type Project } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { formatPeriod } from "@/lib/dates";
import { CaseFigure } from "./figures/case-figure";
import { SystemPlate } from "./system-plate";

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} data-spy={id} aria-labelledby={`${id}-title`} className="mt-14">
      <h2 id={`${id}-title`} className="text-md">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      {items.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-ink-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// The facts next to the title: a ruled table in the column, a blueprint title
// block beside it on wide screens (same markup, so it's read out only once).
async function Facts({ project }: { project: Project }) {
  const locale = await getLocale();
  const t = await getTranslations("case");
  const rows = [
    { label: t("role"), value: project.role[locale] },
    ...project.facts.map((fact) => ({ label: fact.label[locale], value: fact.value[locale] })),
    { label: t("stack"), value: project.stack.join(", ") },
  ];
  return (
    <div className="column mt-10 xl:plate-grid xl:mt-24 xl:self-start xl:rounded-[6px] xl:px-4 xl:py-2 xl:text-plan-line">
      <dl className="border-t border-rule text-ui xl:border-t-0 xl:text-sm">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-x-4 border-b border-rule py-2.5 last:xl:border-b-0 sm:grid-cols-[11rem_1fr] xl:grid-cols-[6.5rem_1fr] xl:border-plan-line/25 2xl:grid-cols-[8.5rem_1fr]">
            <dt className="text-ink-2 xl:text-plan-line/75">{row.label}</dt>
            <dd className="tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
      {project.measured ? (
        <p className="mt-3 text-sm text-ink-2 xl:mt-0 xl:border-t xl:border-plan-line/25 xl:py-2.5 xl:text-xs xl:text-plan-line/75">
          {project.measured[locale]}
        </p>
      ) : null}
    </div>
  );
}

export async function CaseStudy({ project }: { project: Project }) {
  const locale = await getLocale();
  const t = await getTranslations("case");
  const common = await getTranslations("common");
  const nav = await getTranslations("nav");
  const next = projects[(projects.indexOf(project) + 1) % projects.length] ?? project;
  const screenshot = project.screenshot;

  // Wide screens: the page's own sections on the left, the system on the right.
  const rail: RailItem[] = (["problem", "constraints", "built", "hard", "result"] as const).map((id) => ({
    key: id,
    href: `#${id}`,
    label: t(id),
    ...(id === "hard"
      ? { children: project.hard.map((part, i) => ({ key: `hard:${i}`, href: `#hard-${i}`, label: part.title[locale] })) }
      : {}),
  }));
  const keys = ["intro", ...rail.flatMap((item) => [item.key, ...(item.children ?? []).map((child) => child.key)])];

  const lead = (
    <>
      <header className="column pt-10 sm:pt-16 xl:pt-24" data-spy="intro">
        <Link href={{ pathname: "/", hash: `project-${project.slug}` }} className="link text-sm text-ink-2">
          <span aria-hidden="true">← </span>
          {t("back")}
        </Link>
        <p className="mt-8 text-sm text-ink-2">
          {project.client[locale]} · <span className="tabular-nums">{formatPeriod(project.period, locale, common("present"))}</span>
        </p>
        <h1 className="mt-2 text-xl tracking-[-0.02em]">
          <ViewTransition name={`title-${locale}-${project.slug}`}>
            <span className="inline-block">{project.title[locale]}</span>
          </ViewTransition>
        </h1>
        <p className="mt-5 text-md">{project.lede[locale]}</p>
        {project.openSource ? (
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
            {[
              { href: project.openSource.repo, label: t("repo") },
              { href: `${project.openSource.repo}/releases/latest`, label: t("download") },
              { href: project.openSource.website, label: t("website") },
            ].map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <Facts project={project} />

      {screenshot ? (
        <figure className="mx-auto mt-12 max-w-[60rem] xl:col-span-2 xl:mx-0 xl:max-w-none">
          {(["light", "dark"] as const).map((scheme) => (
            <Image
              key={scheme}
              src={screenshot.image[locale][scheme]}
              alt={screenshot.alt[locale]}
              sizes="(min-width: 1536px) 1160px, (min-width: 1040px) 984px, 100vw"
              className={`only-${scheme} h-auto w-full rounded-[6px] border border-rule`}
            />
          ))}
          {/* Same words as the alt text: hidden from screen readers so it isn't read twice. */}
          <figcaption aria-hidden="true" className="column mt-3 text-sm text-ink-2 xl:mx-0">
            {screenshot.alt[locale]}
          </figcaption>
        </figure>
      ) : null}
    </>
  );

  return (
    <article className="shell">
      <ScrollSpy
        label={nav("sections")}
        rail={rail}
        slides={[{ keys, node: <SystemPlate project={project} label={`/projects/${project.slug}`} /> }]}
        lead={lead}
      >
        <div className="column pb-6">
          <Block id="problem" title={t("problem")}>
            <Paragraphs items={project.problem[locale]} />
          </Block>

          <Block id="constraints" title={t("constraints")}>
            <Bullets items={project.constraints[locale]} />
          </Block>

          <Block id="built" title={t("built")}>
            <Paragraphs items={project.built[locale]} />
          </Block>

          <Block id="hard" title={t("hard")}>
            <div className="space-y-8">
              {project.hard.map((part, i) => {
                const related = part.seeAlso ? getProject(part.seeAlso) : undefined;
                return (
                  <div key={part.title.en} id={`hard-${i}`} data-spy={`hard:${i}`}>
                    <h3 className="font-semibold">{part.title[locale]}</h3>
                    <p className="mt-1.5">{part.body[locale]}</p>
                    {related ? (
                      <Link href={`/projects/${related.slug}`} className="link mt-2 inline-block">
                        {t("seeAlso", { title: related.title[locale] })}
                      </Link>
                    ) : null}
                    {/* The figure sits under the part it explains. Between lg and xl it steps out of the column. */}
                    {i === (project.figureUnder ?? 0) ? (
                      <div className="mt-6 mb-12 lg:-mx-32 xl:mx-0">
                        <CaseFigure kind={project.figure} />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Block>

          <Block id="result" title={t("result")}>
            <Bullets items={project.result[locale]} />
          </Block>

          <p className="mt-12 text-sm text-ink-2">{t(project.openSource ? "openSource" : "privacy")}</p>

          <nav aria-label={t("next")} className="no-print mt-16 border-t border-rule pt-5">
            <p className="text-sm text-ink-2">{t("next")}</p>
            <Link href={`/projects/${next.slug}`} className="link mt-1 inline-block font-semibold">
              {next.title[locale]} <span aria-hidden="true">→</span>
            </Link>
            <p className="mt-1 text-ui text-ink-2">{next.summary[locale]}</p>
          </nav>
        </div>
      </ScrollSpy>
    </article>
  );
}
