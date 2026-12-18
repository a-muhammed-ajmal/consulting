/**
 * Section graphics for the public pages.
 *
 * CSS/flex compositions rather than SVG on purpose: each carries real labels,
 * and text inside a scaled <svg> shrinks below the legible floor on a 375px
 * screen. Rails scale; the type does not.
 */

/**
 * A short ordered sequence on a horizontal rail — Strategy → Systems →
 * Execution on Home, and how an engagement starts on /services. The arrow is
 * carried in the accessible label so a screen reader hears the direction once.
 */
export function SequenceRail({ steps, label }: { steps: readonly string[]; label: string }) {
  return (
    <ol
      className="relative mx-auto flex max-w-3xl flex-wrap justify-center gap-x-4 gap-y-7 sm:flex-nowrap"
      aria-label={label}
    >
      {/* The rail the markers sit on. Hidden until the row stops wrapping. */}
      <span className="absolute left-6 right-6 top-5 hidden h-px bg-line sm:block" aria-hidden="true" />
      {steps.map((step, index) => (
        <li
          key={step}
          className="stage-reveal relative z-10 flex basis-1/3 flex-col items-center gap-2 sm:basis-0 sm:flex-1"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white font-mono text-xs font-bold text-brand-ink shadow-1"
            aria-hidden="true"
          >
            0{index + 1}
          </span>
          <span className="text-center font-heading text-xs font-bold text-ink">{step}</span>
        </li>
      ))}
    </ol>
  );
}
