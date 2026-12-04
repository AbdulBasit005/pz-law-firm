import Link from "next/link";
import { Hero } from "@/components/Hero";

export default function NotFound() {
  return (
    <>
      <Hero
        eyebrow="404"
        title="Page not found"
        subtitle="The page you requested could not be located. Use the links below to return to the home page or browse our practice areas."
        primaryCta={{ label: "Return to Home", href: "/" }}
        secondaryCta={{ label: "Practice Areas", href: "/practice-areas" }}
        compact
      />

      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-sm text-stone-700">
          <p>
            If you need assistance with a tax notice, company compliance matter, or consultation request, please{" "}
            <Link
              href="/contact"
              className="font-semibold text-ink-900 underline decoration-accent-500 underline-offset-4"
            >
              contact our Islamabad office
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
