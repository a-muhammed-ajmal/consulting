import type { ReactNode } from "react";
import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import type { Photo, Scene } from "@/lib/photos";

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
  /**
   * A picture that fills the whole band behind the copy, for Home and Services. Below
   * 1024px the copy sits in its sky and the subject stands underneath.
   */
  scene?: Scene;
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
  scene,
  tone = "white",
  accent = "brand",
  orbs = true,
  spokeArc = false,
  signals,
}: PageHeroProps) {
  return (
    <Section
      tone={tone}
      width="wide"
      orbs={orbs && !scene}
      backdrop={scene ? <SceneBackdrop scene={scene} /> : undefined}
      className={cn(
        "py-16 md:py-24",
        scene && "bg-brand-tint",
        scene && !scene.fitScreen && "pb-[92vw] pt-12 sm:pb-[23rem] md:pb-[23rem] md:pt-20 lg:py-24",
        // On a phone the picture takes the height the copy leaves free (27.5rem is the header plus the copy).
        scene?.fitScreen &&
          "pb-(--scene-h) pt-8 [--scene-h:clamp(14rem,calc(100svh-27.5rem),18rem)] sm:[--scene-h:21.5rem] md:pb-(--scene-h) md:pt-16 lg:py-16",
      )}
    >
      {spokeArc ? <SpokeArc /> : null}
      <div
        className={cn(
          "grid items-center gap-12",
          "lg:grid-cols-12",
          (aside || photo) && "lg:gap-16",
          photo && (aside ? "lg:min-h-[28rem]" : "lg:min-h-[20rem]"),
          scene && !scene.fitScreen && "lg:min-h-[28rem]",
          scene?.fitScreen && "lg:min-h-[clamp(23rem,calc(100svh-14rem),28rem)]",
        )}
      >
        <div className={photo || scene ? "relative z-10 lg:col-span-6" : aside ? "lg:col-span-7" : "lg:col-span-8"}>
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
                (photo || scene) && "lg:max-w-lg",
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
              className="rounded-3xl shadow-2 lg:absolute lg:-inset-y-24 lg:left-[42%] lg:right-[calc(50%-50vw)] lg:aspect-auto lg:rounded-none lg:bg-transparent lg:shadow-none lg:[mask-image:linear-gradient(to_right,transparent_2%,black_24%)]"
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
 * The full-band picture, with a light veil on the side the copy sits on. From
 * 2000px the band is wider than the picture, so the picture keeps its height and
 * fades into the band on the left instead of being cropped.
 */
function SceneBackdrop({ scene }: { scene: Scene }) {
  const common = { alt: scene.alt, loading: "eager", fetchPriority: "high" } as const;
  const { props: wide } = getImageProps({
    ...common,
    src: scene.wide,
    sizes: "(min-width: 1024px) 2048px, 1475px",
  });
  const { props: narrow } = getImageProps({ ...common, src: scene.narrow, sizes: scene.fitScreen ? "553px" : "100vw" });

  return (
    <>
      <picture>
        <source media="(min-width: 640px)" srcSet={wide.srcSet} sizes={wide.sizes} />
        <img
          {...narrow}
          alt={scene.alt}
          className={cn(
            "absolute inset-x-0 bottom-0 w-full",
            scene.fitScreen
              ? // The offsets hold the subject just right of centre, beside the copy, at every width.
                "h-(--scene-h) object-cover object-center sm:object-[right_min(0px,calc(50vw-27.25rem))_top_50%] lg:h-[72%] lg:object-[right_calc(50vw-48.5rem)_top_50%] xl:h-[92%] xl:object-[right_calc(50vw-58rem)_top_50%] min-[116rem]:left-auto min-[116rem]:right-[calc(50vw-58rem)] min-[116rem]:w-auto min-[116rem]:max-w-none min-[116rem]:object-center min-[116rem]:[mask-image:linear-gradient(to_right,transparent,black_20%,black_90%,transparent)]"
              : "h-auto sm:h-[26rem] sm:object-cover sm:object-right lg:h-[72%] xl:h-[94%] 2xl:h-full min-[2000px]:left-auto min-[2000px]:w-auto min-[2000px]:max-w-none min-[2000px]:[mask-image:linear-gradient(to_right,transparent,black_20%)]",
          )}
        />
      </picture>
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/25 to-transparent lg:bg-gradient-to-r lg:from-white/70 lg:via-white/40 lg:via-35% lg:to-transparent lg:to-60%"
        aria-hidden="true"
      />
    </>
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
