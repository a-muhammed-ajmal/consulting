import { GUIDING_PRINCIPLE, PILLARS, PILLARS_LEAD } from "@/lib/scalability";

/**
 * The hero aside: the Three Core Pillars of Scalability as one connected
 * stack, closed by Strategy → Systems → Execution.
 *
 * Glass rather than a flat card: it sits over the hero's ambient orbs, which
 * is the one place the frosted treatment has something to frost.
 */
export function PillarsVisual() {
  return (
    <div
      className="reveal glass-panel hover-lift relative rounded-2xl p-6"
      role="img"
      aria-label={`The Three Core Pillars of Scalability: ${PILLARS.map((pillar) => pillar.name).join(", ")}.`}
    >
      <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-ink">
        The Three Core Pillars of Scalability
      </p>
      <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-muted">{PILLARS_LEAD}</p>
      <div className="relative mt-6 space-y-2 before:absolute before:-left-3 before:top-5 before:bottom-5 before:w-px before:bg-line sm:before:-left-4">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="group relative flex items-center gap-3 rounded-xl border border-line bg-brand-tint px-3 py-2.5 transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand"
          >
            <span
              className="relative z-10 -ml-5 flex h-3 w-3 shrink-0 rounded-full border-2 border-white bg-brand shadow-1 sm:-ml-6"
              aria-hidden="true"
            />
            <span className="font-mono text-xs text-muted">{pillar.number}</span>
            <span className="font-heading text-xs font-bold text-ink">{pillar.name}</span>
            <span
              className="ml-auto h-1.5 w-7 origin-left rounded-full bg-brand-soft transition-[transform,background-color] duration-200 ease-out group-hover:scale-x-150 group-hover:bg-brand"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
      <p className="mt-6 border-t border-line pt-4 font-body text-xs leading-relaxed text-muted">
        {GUIDING_PRINCIPLE.sequence.join(" → ")}
      </p>
    </div>
  );
}
