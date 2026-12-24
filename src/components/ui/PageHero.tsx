import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import type { Photo } from "@/lib/photos";

/**
 * The page-opening hero.
 *
 * Deliberately asymmetric: with an `aside` it splits 7/5, and without one the
 * copy runs to 8 of 12 columns so the measure stays readable and the ambient
 * orb has room on the right. Centered hero blocks are what made every page here
 * read as the same template, so this component does not offer that option.
 */
type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Buttons. Rendered in a row that wraps to a column on small screens. */
  actions?: ReactNode;
  /** Fine print under the actions — disclaimers, "free and private", etc. */
  note?: string;
  /** The right-hand 5 columns. A visual, a glass panel, a form. */
  aside?: ReactNode;
  /**
   * The hero photograph. From 1024px it fills the right half of the band edge to
   * edge and fades into the band colour behind the copy; below that it is a framed
   * picture under the actions. With `aside`, the aside sits on top of it.
   */
  photo?: Photo;
  /** A taller photo at every width, for the home page. */
  tall?: boolean;
  tone?: "white" | "light" | "tint";
  /** Eyebrow colour. Amber is the accent voice; blue is the default. */
  accent?: "brand" | "amber";
  /** Ambient radials. On by default; Privacy turns them off. */
  orbs?: boolean;
  /**
   * The rotating spoke figure behind the copy. Off by default — it is a
   * marketing device, and Privacy and admin are deliberately quiet.
   */
  spokeArc?: boolean;
  /**
   * Optional 3-up row of glass cards under the actions. A separate slot from
   * `aside`: a route may use either.
   */
  signals?: ReactNode[];
};

export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  note,
  aside,
  photo,
  tall = false,
  tone = "white",
  accent = "brand",
  orbs = true,
  spokeArc = false,
  signals,
}: PageHeroProps) {
  return (
    <Section tone={tone} width="wide" orbs={orbs} className="py-16 md:py-24">
      {spokeArc ? <SpokeArc /> : null}
      <div
        className={cn(
          "grid items-center gap-12",
          "lg:grid-cols-12",
          (aside || photo) && "lg:gap-16",
          photo && (tall || aside ? "lg:min-h-[28rem]" : "lg:min-h-[20rem]"),
        )}
      >
        <div className={photo ? "relative z-10 lg:col-span-6" : aside ? "lg:col-span-7" : "lg:col-span-8"}>
          <span
            className={cn(
              "reveal eyebrow mb-4 block",
              accent === "amber" ? "text-accent-ink" : "text-brand-ink",
            )}
          >
            {eyebrow}
          </span>
          <h1 className="reveal font-heading text-[length:var(--step-5)] font-extrabold leading-tight">
            {title}
          </h1>
          {lead ? (
            <p
              className={cn(
                "reveal mt-6 max-w-2xl font-body text-[length:var(--step-0)] leading-relaxed text-muted",
                photo && "lg:max-w-lg",
              )}
            >
              {lead}
            </p>
          ) : null}
          {actions ? (
            <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
          ) : null}
          {note ? (
            <p className={cn("reveal mt-4 font-body text-xs text-muted", photo && "lg:max-w-lg")}>{note}</p>
          ) : null}
          {signals?.length ? (
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {signals.map((signal, index) => (
                <li key={index} className="reveal glass-panel rounded-2xl p-5">
                  {signal}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {photo ? (
          <div className="lg:col-span-6 lg:self-end">
            <PhotoFrame
              photo={photo}
              preload
              sizes="(min-width: 1024px) 60vw, calc(100vw - 48px)"
              className={cn(
                "rounded-3xl shadow-2 lg:absolute lg:-inset-y-24 lg:left-[42%] lg:right-[calc(50%-50vw)] lg:aspect-auto lg:rounded-none lg:bg-transparent lg:shadow-none lg:[mask-image:linear-gradient(to_right,transparent_2%,black_24%)]",
                tall && "aspect-[5/4] sm:aspect-[3/2]",
              )}
            />
            {aside}
          </div>
        ) : aside ? (
          <div className="lg:col-span-5">{aside}</div>
        ) : null}
      </div>
    </Section>
  );
}

/**
 * Decorative hero figure: eight rotating spokes masked to an annulus, with a
 * dashed ring counter-rotating inside it. Both loops live in `globals.css` and
 * resolve to a rest frame under `prefers-reduced-motion`.
 */
function SpokeArc() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -right-24 -top-24 h-[34rem] w-[34rem] md:-right-16">
        <div className="spoke-arc absolute inset-0" />
        <div className="spoke-ring absolute inset-[18%]" />
      </div>
    </div>
  );
}
