import Link from "next/link";
import { FIRM_INFO } from "@/content/firm";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import { RichCopy } from "./RichCopy";

interface CtaBannerProps {
  heading: string;
  text: string;
  buttonLabel: string;
  buttonHref?: string;
  showWhatsApp?: boolean;
  dir?: "ltr" | "rtl";
  lang?: "en" | "ur";
}

export function CtaBanner({
  heading,
  text,
  buttonLabel,
  buttonHref = "/contact",
  showWhatsApp = true,
  dir = "ltr",
  lang = "en",
}: CtaBannerProps) {
  return (
    <section dir={dir} lang={lang} className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-7 text-white sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-500/25 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {heading}
              </h2>
              <p className="text-base leading-relaxed text-white/80">
                <RichCopy text={text} tone="dark" />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href={buttonHref}
                className="btn-pill inline-flex items-center gap-2 bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600"
              >
                <span>{buttonLabel}</span>
                <ArrowRightIcon
                  className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`}
                />
              </Link>

              {showWhatsApp ? (
                <a
                  href={FIRM_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white hover:bg-white/15"
                >
                  <WhatsAppIcon className="h-4 w-4 text-accent-300" />
                  <span>{FIRM_INFO.phoneDisplay}</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
