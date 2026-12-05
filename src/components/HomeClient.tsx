"use client";

import Image from "next/image";
import Link from "next/link";
import { ABOUT_CONTENT } from "@/content/about";
import { FIRM_INFO } from "@/content/firm";
import { HOME_CONTENT } from "@/content/home";
import { BLOG_POSTS } from "@/content/posts";
import { useLanguage } from "./LanguageProvider";
import { ServiceCards } from "./ServiceCards";
import { StepCards } from "./StepCards";
import { BlogCard } from "./BlogCard";
import { CtaBanner } from "./CtaBanner";
import { ArrowRightIcon } from "./Icons";

/** Informational practice-mix weights (not case outcomes). */
const PRACTICE_BARS = [
  { label: "Tax", labelUr: "ٹیکس", value: 92 },
  { label: "Corp", labelUr: "کارپوریٹ", value: 74 },
  { label: "UK", labelUr: "یو کے", value: 62 },
  { label: "Trust", labelUr: "ٹرسٹ", value: 46 },
  { label: "IP", labelUr: "آئی پی", value: 58 },
  { label: "AML", labelUr: "اے ایم ایل", value: 40 },
  { label: "Setup", labelUr: "سیٹ اپ", value: 78 },
] as const;

export function HomeClient() {
  const { language, setLanguage } = useLanguage();
  const isUr = language === "ur";
  const dir = isUr ? "rtl" : "ltr";
  const copy = isUr ? HOME_CONTENT.ur : HOME_CONTENT.en;
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div dir={dir} lang={language}>
      <section className="relative overflow-hidden pb-8 pt-6 sm:pb-12 sm:pt-8">
        <div
          aria-hidden="true"
          className="hero-blob right-[8%] top-[10%] h-[28rem] w-[28rem] bg-accent-500/20"
        />
        <div
          aria-hidden="true"
          className="hero-blob left-[5%] top-[40%] h-72 w-72 bg-white/80"
        />
        <div
          aria-hidden="true"
          className="hero-blob bottom-[5%] right-[30%] h-56 w-56 bg-accent-300/25"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
          {/* Left copy */}
          <div className="relative z-10 space-y-6 lg:col-span-6 lg:pb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">
              {copy.eyebrow}
            </p>
            <h1 className="max-w-xl text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-[3.35rem]">
              {isUr
                ? copy.h1
                : "Solving legal matters with confidence."}
            </h1>
            <p className="max-w-md text-base leading-relaxed text-stone-600 sm:text-lg">
              {isUr
                ? copy.subheadline
                : "A dedicated legal practice committed to clear advice on tax, company law and compliance in Islamabad."}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="btn-pill inline-flex items-center gap-2 bg-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-600"
              >
                <span>{copy.ctaButton}</span>
                <ArrowRightIcon
                  className={`h-4 w-4 ${isUr ? "rotate-180" : ""}`}
                />
              </Link>
              <Link
                href="/practice-areas"
                className="btn-pill inline-flex items-center gap-2 border border-surface-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-ink-900 hover:bg-white"
              >
                {isUr ? copy.secondaryButton : "Learn More"}
              </Link>
            </div>

            {/* Team strip — both advocates */}
            <div className="glass-panel-strong mt-4 max-w-md space-y-3 rounded-[1.5rem] p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-600">
                  {isUr ? "ہماری ٹیم" : "Our Team"}
                </p>
                <Link
                  href="/about#team"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600 hover:text-accent-700"
                >
                  {isUr ? "پروفائلز دیکھیں" : "View profiles"}
                  <ArrowRightIcon
                    className={`h-3 w-3 ${isUr ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
              <div className="space-y-2.5">
                {ABOUT_CONTENT.teamMembers.map((member) => (
                  <div key={member.name} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={member.photo}
                        alt={isUr ? member.nameUr : member.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink-900">
                        {isUr ? member.nameUr : member.name}
                      </p>
                      <p className="truncate text-[11px] text-stone-600">
                        {isUr ? member.roleUr : member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right visual column */}
          <div className="relative z-10 lg:col-span-6">
            <div className="relative mx-auto min-h-[420px] max-w-lg sm:min-h-[520px] lg:max-w-none">
              {/* Social proof style card */}
              <div
                className={`glass-panel absolute z-20 rounded-2xl p-3.5 sm:p-4 ${
                  isUr ? "left-0 top-2 sm:left-4" : "right-0 top-2 sm:right-4"
                } w-[11.5rem] sm:w-52`}
              >
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-extrabold text-ink-900">8</p>
                  <div className="flex -space-x-2">
                    {["T", "C", "I"].map((letter) => (
                      <span
                        key={letter}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-accent-100 text-[10px] font-bold text-accent-700"
                      >
                        {letter}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-stone-600">
                  {isUr
                    ? "ٹیکس، کارپوریٹ اور تعمیل میں مرکوز عملی شعبے۔"
                    : "Focused practice areas across tax, corporate and compliance."}
                </p>
              </div>

              {/* Lady Justice — gentle scale-balance tip */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 top-4 flex items-end justify-center sm:top-0">
                <Image
                  src="/images/lady-justice.webp"
                  alt=""
                  width={900}
                  height={670}
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 380px, 460px"
                  className="lady-justice-balance h-[300px] w-auto max-w-none object-contain drop-shadow-2xl sm:h-[380px] lg:h-[460px]"
                />
              </div>

              {/* Practice mix chart card */}
              <div
                className={`glass-panel-strong absolute bottom-2 z-20 w-[15rem] rounded-[1.35rem] p-4 sm:w-64 sm:p-5 ${
                  isUr ? "right-0 sm:right-2" : "left-0 sm:left-2"
                }`}
              >
                <p className="text-xs font-semibold text-ink-900">
                  {isUr ? "عملی توجہ کا جائزہ" : "Practice focus overview"}
                </p>
                <p className="mt-0.5 text-[10px] text-stone-600">
                  {isUr
                    ? "معلوماتی جائزہ — دعویٰ نہیں"
                    : "Informational mix — not a performance claim"}
                </p>

                <div className="relative mt-4 h-32">
                  {/* Horizontal guide lines */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 bottom-5 flex flex-col justify-between"
                  >
                    {[0, 1, 2, 3].map((line) => (
                      <div
                        key={line}
                        className="border-t border-dashed border-stone-300/80"
                      />
                    ))}
                  </div>

                  <div className="relative flex h-full items-end gap-1.5 pb-5">
                    {PRACTICE_BARS.map((bar, index) => (
                      <div
                        key={bar.label}
                        className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                      >
                        <div className="relative flex w-full flex-1 items-end justify-center">
                          <div
                            className="practice-bar w-[85%] max-w-[1.35rem] rounded-t-md bg-gradient-to-t from-accent-600 via-accent-500 to-accent-300 shadow-[0_4px_12px_rgba(255,107,44,0.28)]"
                            style={{
                              height: `${bar.value}%`,
                              animationDelay: `${index * 80}ms`,
                            }}
                            title={`${bar.label}: ${bar.value}%`}
                          />
                        </div>
                        <span className="text-[8px] font-semibold uppercase tracking-wide text-stone-600">
                          {isUr ? bar.labelUr : bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom social / contact strip */}
        <div className="relative z-10 mx-auto mt-6 flex max-w-6xl justify-center px-4 sm:mt-2 sm:px-6 lg:px-8">
          <div className="glass-panel inline-flex items-center gap-1 rounded-2xl px-2 py-2">
            <a
              href={FIRM_INFO.phoneHref}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-white hover:text-ink-900"
            >
              Call
            </a>
            <a
              href={FIRM_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-white hover:text-ink-900"
            >
              WhatsApp
            </a>
            <a
              href={FIRM_INFO.emailHref}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-white hover:text-ink-900"
            >
              Email
            </a>
          </div>
        </div>
      </section>

      <div className="border-y border-surface-200/80 bg-white/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs text-stone-600 sm:px-6 lg:px-8">
          <span>
            {isUr
              ? "آپ پی زیڈ لاء فرم کا صفحہ اول اردو میں دیکھ رہے ہیں۔"
              : "PZ Law Firm — Led by Bakhtawar Zafar, Advocate, CEO & Founder | Zaki Center, I-8 Markaz, Islamabad."}
          </span>
          <button
            type="button"
            onClick={() => setLanguage(isUr ? "en" : "ur")}
            className="font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
          >
            {isUr ? "Switch to English" : "اردو میں دیکھیں"}
          </button>
        </div>
      </div>

      <ServiceCards
        heading={copy.whatWeDoHeading}
        accent={copy.whatWeDoAccent}
        intro={copy.whatWeDoIntro}
        ctaLabel={copy.whatWeDoCta}
        items={copy.whatWeDoCards}
        dir={dir}
        lang={language}
      />

      <StepCards
        heading={copy.howWeWorkHeading}
        accent={copy.howWeWorkAccent}
        intro={copy.howWeWorkIntro}
        note={copy.howWeWorkNote}
        steps={copy.howWeWorkSteps}
        dir={dir}
        lang={language}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                {copy.latestInsightsHeading}
              </h2>
              <p className="text-base text-stone-600">
                {copy.latestInsightsSubheading}
              </p>
            </div>
            <Link
              href="/insights"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4 hover:text-accent-700"
            >
              <span>{copy.viewAllInsights}</span>
              <ArrowRightIcon
                className={`h-4 w-4 ${isUr ? "rotate-180" : ""}`}
              />
            </Link>
          </div>

          <div
            dir="ltr"
            lang="en"
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading={copy.closingCtaHeading}
        text={copy.closingCtaText}
        buttonLabel={copy.closingCtaButton}
        dir={dir}
        lang={language}
      />
    </div>
  );
}
