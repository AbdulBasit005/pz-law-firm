import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  breadcrumb?: Array<{ label: string; href?: string }>;
  dir?: "ltr" | "rtl";
  lang?: "en" | "ur";
  compact?: boolean;
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  breadcrumb,
  dir = "ltr",
  lang = "en",
  compact = false,
}: HeroProps) {
  return (
    <section
      dir={dir}
      lang={lang}
      className={`relative overflow-hidden ${
        compact ? "py-10 sm:py-14" : "py-14 sm:py-20"
      }`}
    >
      <div
        aria-hidden="true"
        className="hero-blob -right-20 -top-10 h-64 w-64 bg-accent-500/15"
      />
      <div
        aria-hidden="true"
        className="hero-blob bottom-0 left-10 h-48 w-48 bg-white/70"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-stone-600"
          >
            {breadcrumb.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                {idx > 0 ? <span aria-hidden="true">/</span> : null}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent-600"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-medium text-ink-900">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        ) : null}

        <div className="glass-panel max-w-3xl space-y-5 rounded-[2rem] p-7 sm:p-10">
          {eyebrow ? (
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent-500" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">
                {eyebrow}
              </p>
            </div>
          ) : null}

          <h1
            className={`font-bold tracking-tight text-ink-900 ${
              compact
                ? "text-3xl leading-tight sm:text-4xl"
                : "text-3xl leading-[1.12] sm:text-4xl lg:text-5xl"
            }`}
          >
            {title}
          </h1>

          {subtitle ? (
            <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {subtitle}
            </p>
          ) : null}

          {primaryCta || secondaryCta ? (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {primaryCta ? (
                <Link
                  href={primaryCta.href}
                  className="btn-pill inline-flex items-center gap-2 bg-accent-500 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-600"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRightIcon
                    className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`}
                  />
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className="btn-pill inline-flex items-center gap-2 border border-surface-300 bg-white/80 px-5 py-3 text-sm font-semibold text-ink-900 hover:bg-white"
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
