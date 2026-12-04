import Link from "next/link";
import { ArrowRightIcon, CheckIcon, FileTextIcon, ScalesIcon } from "./Icons";

export interface ServiceCardItem {
  title: string;
  eyebrow?: string;
  description: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}

interface ServiceCardsProps {
  heading: string;
  accent?: string;
  intro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: ReadonlyArray<ServiceCardItem>;
  dir?: "ltr" | "rtl";
  lang?: "en" | "ur";
}

const PILLAR_ICONS = [ScalesIcon, FileTextIcon, CheckIcon] as const;

export function ServiceCards({
  heading,
  accent,
  intro,
  ctaLabel,
  ctaHref = "/practice-areas",
  items,
  dir = "ltr",
  lang = "en",
}: ServiceCardsProps) {
  return (
    <section dir={dir} lang={lang} className="relative overflow-hidden py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="hero-blob -right-20 top-10 h-72 w-72 bg-accent-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent-500" aria-hidden="true" />
              {accent ? (
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">
                  {accent}
                </p>
              ) : null}
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              {heading}
            </h2>
            {intro ? (
              <p className="text-base leading-relaxed text-stone-600 sm:text-lg">
                {intro}
              </p>
            ) : null}
          </div>

          {ctaLabel ? (
            <Link
              href={ctaHref}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
            >
              <span>{ctaLabel}</span>
              <ArrowRightIcon
                className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`}
              />
            </Link>
          ) : null}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {items.map((card, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
            return (
              <article
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/70 shadow-glass backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-500 via-accent-400 to-accent-300 opacity-90"
                />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-900 text-accent-300 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-3xl font-semibold text-ink-900/10 transition-colors group-hover:text-accent-500/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {card.eyebrow ? (
                    <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent-600">
                      {card.eyebrow}
                    </p>
                  ) : null}

                  <h3 className="mt-2 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    {card.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-surface-200/90 pt-5">
                    {card.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group/link inline-flex items-start gap-2 text-sm font-medium text-ink-800 transition-colors hover:text-accent-600"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                          <span className="underline-offset-4 group-hover/link:underline">
                            {link.label}
                          </span>
                          <ArrowRightIcon
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500 opacity-0 transition-all group-hover/link:opacity-100 ${
                              dir === "rtl"
                                ? "rotate-180 -translate-x-1 group-hover/link:translate-x-0"
                                : "translate-x-0 group-hover/link:translate-x-0.5"
                            }`}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
