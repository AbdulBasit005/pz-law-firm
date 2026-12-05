"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FIRM_INFO, NAVIGATION_ITEMS } from "@/content/firm";
import { useLanguage } from "./LanguageProvider";
import { CloseIcon, GlobeIcon, MenuIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isUr = language === "ur";

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="glass-panel-strong mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 sm:px-5">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:rounded-full"
          onClick={() => setMobileOpen(false)}
          aria-label={isUr ? FIRM_INFO.nameUr : FIRM_INFO.name}
        >
          <Image
            src="/images/pz-logo.webp"
            alt={isUr ? FIRM_INFO.nameUr : "PZ Law Firm — Tax and Corporate"}
            width={220}
            height={64}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const pathOnly = item.href.split("#")[0] ?? item.href;
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href.includes("#")
                  ? false
                  : pathname === pathOnly ||
                    pathname.startsWith(`${pathOnly}/`);
            return (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-surface-200/90 text-ink-900"
                    : "text-stone-700 hover:bg-white/70 hover:text-ink-900"
                }`}
              >
                {isUr ? item.labelUr : item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language selector"
            className="hidden items-center gap-1 rounded-full border border-surface-200 bg-white/60 px-2 py-1 text-xs font-medium sm:inline-flex"
          >
            <GlobeIcon className="h-3.5 w-3.5 text-accent-600" />
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={`rounded-full px-2 py-1 transition-colors ${
                language === "en"
                  ? "bg-ink-900 text-white"
                  : "text-stone-700 hover:text-ink-900"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ur")}
              aria-pressed={language === "ur"}
              lang="ur"
              className={`rounded-full px-2 py-1 transition-colors ${
                language === "ur"
                  ? "bg-ink-900 text-white"
                  : "text-stone-700 hover:text-ink-900"
              }`}
            >
              اردو
            </button>
          </div>

          <Link
            href="/contact"
            className="btn-pill hidden bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-ink-800 sm:inline-flex"
          >
            {isUr ? "رابطہ" : "Contact Us"}
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-200 bg-white/70 text-ink-900 hover:bg-white xl:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="glass-panel-strong mx-auto mt-2 max-w-6xl rounded-[1.75rem] px-4 py-4 xl:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const pathOnly = item.href.split("#")[0] ?? item.href;
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.includes("#")
                    ? false
                    : pathname === pathOnly ||
                      pathname.startsWith(`${pathOnly}/`);
              return (
                <Link
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-full px-4 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-surface-200 text-ink-900"
                      : "text-stone-700 hover:bg-white/80 hover:text-ink-900"
                  }`}
                >
                  {isUr ? item.labelUr : item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 space-y-3 border-t border-surface-200 pt-4">
            <div className="flex gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`flex-1 rounded-full px-3 py-2 text-sm font-medium ${
                  language === "en"
                    ? "bg-ink-900 text-white"
                    : "bg-white/70 text-stone-700"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage("ur")}
                lang="ur"
                className={`flex-1 rounded-full px-3 py-2 text-sm font-medium ${
                  language === "ur"
                    ? "bg-ink-900 text-white"
                    : "bg-white/70 text-stone-700"
                }`}
              >
                اردو
              </button>
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-pill flex w-full items-center justify-center bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-800"
            >
              {isUr ? "رابطہ کریں" : "Contact Us"}
            </Link>
            <div className="space-y-1 px-1 text-xs text-stone-600">
              <p>{isUr ? FIRM_INFO.addressUr : FIRM_INFO.address}</p>
              <p>
                <a
                  href={FIRM_INFO.phoneHref}
                  className="font-medium text-ink-900 underline decoration-accent-500 underline-offset-2"
                >
                  {FIRM_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
