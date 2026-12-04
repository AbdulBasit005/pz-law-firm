export interface StepCardItem {
  number: string;
  title: string;
  description: string;
  detail?: string;
}

interface StepCardsProps {
  heading: string;
  accent?: string;
  intro?: string;
  note?: string;
  steps: ReadonlyArray<StepCardItem>;
  dir?: "ltr" | "rtl";
  lang?: "en" | "ur";
}

export function StepCards({
  heading,
  accent,
  intro,
  note,
  steps,
  dir = "ltr",
  lang = "en",
}: StepCardsProps) {
  return (
    <section
      dir={dir}
      lang={lang}
      className="relative overflow-hidden py-16 sm:py-20"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-surface-300 to-transparent" />
      <div
        aria-hidden="true"
        className="hero-blob -left-16 bottom-0 h-64 w-64 bg-white/70"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent-500" aria-hidden="true" />
            {accent ? (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-600">
                {accent}
              </p>
            ) : null}
            <span className="h-px w-8 bg-accent-500" aria-hidden="true" />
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

        <ol className="relative mt-14 grid gap-6 md:grid-cols-3 md:gap-5">
          {/* Connector line (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute start-[16.5%] end-[16.5%] top-[2.75rem] hidden h-px bg-gradient-to-r from-accent-300 via-accent-500 to-accent-300 md:block"
          />

          {steps.map((step, index) => (
            <li key={step.number} className="relative">
              <div className="glass-panel-strong relative flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7">
                <div className="relative z-10 flex items-center gap-3">
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-accent-300 ring-4 ring-surface-50 shadow-soft">
                    {step.number}
                  </span>
                  {index < steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-accent-200 md:hidden"
                    />
                  ) : null}
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-1 -top-2 font-serif text-7xl font-semibold leading-none text-ink-900/[0.04]"
                >
                  {step.number}
                </span>

                <h3 className="relative z-10 mt-5 text-2xl font-bold tracking-tight text-ink-900">
                  {step.title}
                </h3>
                <p className="relative z-10 mt-3 flex-1 text-sm leading-relaxed text-stone-700">
                  {step.description}
                </p>
                {step.detail ? (
                  <p className="relative z-10 mt-5 border-t border-surface-200/80 pt-4 text-xs font-medium text-accent-700">
                    {step.detail}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        {note ? (
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-stone-600">
            {note}
          </p>
        ) : null}
      </div>
    </section>
  );
}
