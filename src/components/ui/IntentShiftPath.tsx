import type { CSSProperties } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Cpu,
  Flame,
  LifeBuoy,
  type LucideIcon,
  TrendingUp,
  UserRound,
  Users,
  Workflow,
} from "lucide-react";
import { INTENT_SHIFT } from "@/lib/scalability";
import { cn } from "@/lib/utils";

/**
 * The intent shift as one line — ANCHOR §10.1.
 *
 * It goes round in a loop for each "from" word, straightens at the shift, then
 * climbs through each "to" word. The drawing has no axis and no value: it shows
 * a change of pattern, never a result (ANCHOR §12).
 *
 * From `lg` the words sit on the line. Below that the line is a strip above two
 * plain lists, because the words would not fit on it.
 */
const WIDTH = 1280;
const HEIGHT = 352;

/* Loops: a point on a circle that also moves right by LOOP_STEP per turn. */
const LOOP_START_X = 44;
const LOOP_STEP = 122;
const LOOP_CENTER_Y = 198;
const LOOP_REACH_X = 80;
const LOOP_REACH_Y = 62;

const SHIFT_X = 582;

type Point = readonly [x: number, y: number];

const round = (value: number) => Math.round(value * 10) / 10;

function loopPoint(turns: number): Point {
  const angle = turns * 2 * Math.PI;
  return [
    LOOP_START_X + LOOP_STEP * turns + LOOP_REACH_X * Math.sin(angle),
    LOOP_CENTER_Y + LOOP_REACH_Y * Math.cos(angle),
  ];
}

function loopsPath(count: number): string {
  const samples = 32 * count;
  const points = Array.from({ length: samples + 1 }, (_, i) => loopPoint((i / samples) * count));
  return points.map(([x, y]) => `L${round(x)} ${round(y)}`).join("");
}

/* The climb: one cubic curve that leaves the last loop level. */
const LOOPS = INTENT_SHIFT.from.length;
const BASE_Y = LOOP_CENTER_Y + LOOP_REACH_Y;
const CLIMB: readonly [Point, Point, Point, Point] = [
  [LOOP_START_X + LOOP_STEP * LOOPS, BASE_Y],
  [740, BASE_Y],
  [980, 196],
  [1232, 52],
];

function climbPoint(t: number): Point {
  const s = 1 - t;
  const weights = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t];
  const axis = (i: 0 | 1) => CLIMB.reduce((sum, point, n) => sum + point[i] * weights[n], 0);
  return [axis(0), axis(1)];
}

const [start, c1, c2, end] = CLIMB;
const climbCurve = `C${c1.join(" ")} ${c2.join(" ")} ${end.join(" ")}`;
const LINE = `M-10 ${BASE_Y}${loopsPath(LOOPS)}${climbCurve}`;
const AREA = `M${start.join(" ")}${climbCurve}L${WIDTH} 26V${HEIGHT}H${start[0]}Z`;

const fromIcons: readonly LucideIcon[] = [LifeBuoy, CalendarDays, UserRound, Flame];
const toIcons: readonly LucideIcon[] = [TrendingUp, Cpu, Workflow, Users, CalendarCheck];

/** Where each "to" word sits along the climb, 0 at the last loop and 1 at the tip. */
const TO_STOPS = [0.29, 0.45, 0.6, 0.745, 0.885];

const place = ([x, y]: Point) =>
  ({ "--x": `${round((x / WIDTH) * 1000) / 10}%`, "--y": `${round((y / HEIGHT) * 1000) / 10}%` }) as CSSProperties;

/* In drawing units: the drawing shrinks to a strip on a phone, so its line is drawn thicker there. */
const lineWidth = "[stroke-width:11] md:[stroke-width:8] lg:[stroke-width:6]";

const itemClasses =
  "flex min-w-0 items-center gap-2.5 font-body text-[length:var(--step-0)] leading-snug lg:absolute xl:text-[length:var(--step-1)] lg:left-(--x) lg:top-(--y) lg:block lg:h-0 lg:w-0";
const iconClasses =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full lg:absolute lg:h-11 lg:w-11 lg:-translate-x-1/2 lg:-translate-y-1/2";

export function IntentShiftPath({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "@container relative overflow-hidden rounded-3xl border border-line bg-white shadow-2",
        className,
      )}
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block h-auto w-full" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="shift-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={WIDTH} y2="0">
            <stop offset="0.36" className="[stop-color:var(--color-line-strong)]" />
            <stop offset="0.5" className="[stop-color:var(--color-brand)]" />
            <stop offset="1" className="[stop-color:var(--color-brand)]" />
          </linearGradient>
          <linearGradient id="shift-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="[stop-color:var(--color-brand-soft)]" />
            <stop offset="1" className="[stop-color:var(--color-brand-soft)]" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <rect width={SHIFT_X} height={HEIGHT} className="fill-canvas-light" />
        <path d={AREA} fill="url(#shift-area)" />
        <rect x={start[0]} width={SHIFT_X - start[0]} height={HEIGHT} className="fill-canvas-light" />
        <line
          x1={SHIFT_X}
          x2={SHIFT_X}
          y1="0"
          y2={HEIGHT}
          strokeDasharray="6 8"
          strokeWidth="2"
          className="stroke-line-strong"
        />
        <path d={LINE} fill="none" stroke="url(#shift-line)" strokeLinecap="round" strokeLinejoin="round" className={lineWidth} />
        <path
          d="M1200 46L1236 50L1220 83"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("stroke-brand", lineWidth)}
        />
      </svg>

      {/* The turning point. The section heading names it, so this is a sign, not new text. */}
      <span
        aria-hidden="true"
        style={place([SHIFT_X, climbPoint(0.115)[1]])}
        className="absolute left-(--x) top-(--y) hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-accent text-ink shadow-2 lg:inline-flex"
      >
        <ArrowRight className="h-6 w-6" strokeWidth={2.5} />
      </span>

      <div className="grid gap-5 border-t border-line p-5 md:grid-cols-2 md:p-6 lg:contents">
        <div className="lg:contents">
          <p className="eyebrow mb-3 text-muted lg:absolute lg:left-7 lg:top-6 lg:mb-0">From</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-3 lg:contents">
            {INTENT_SHIFT.from.map((item, index) => {
              const Icon = fromIcons[index];
              const above = index % 2 === 1;
              return (
                <li
                  key={item}
                  style={place([LOOP_START_X + LOOP_STEP * (index + 0.5), LOOP_CENTER_Y - 10])}
                  className={cn(itemClasses, "text-muted")}
                >
                  <span className={cn(iconClasses, "bg-white text-muted ring-1 ring-line lg:ring-0 lg:bg-transparent")}>
                    <Icon className="h-4 w-4 lg:h-6 lg:w-6" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "lg:absolute lg:-translate-x-1/2 lg:whitespace-nowrap",
                      above ? "lg:bottom-[4.9cqw]" : "lg:top-[6.7cqw]",
                    )}
                  >
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="lg:contents">
          <p className="eyebrow mb-3 text-brand-ink lg:absolute lg:left-[47.6%] lg:top-6 lg:mb-0">To</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-3 lg:contents">
            {INTENT_SHIFT.to.map((item, index) => {
              const Icon = toIcons[index];
              const above = index % 2 === 1;
              return (
                <li
                  key={item}
                  style={place(climbPoint(TO_STOPS[index]))}
                  className={cn(itemClasses, "font-medium text-ink")}
                >
                  <span className={cn(iconClasses, "bg-brand text-white lg:border-4 lg:border-white lg:shadow-2 lg:h-13 lg:w-13")}>
                    <Icon className="h-4 w-4 lg:h-5 lg:w-5" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "lg:absolute lg:whitespace-nowrap",
                      above ? "lg:-right-5 lg:bottom-8" : "lg:-left-5 lg:top-8",
                    )}
                  >
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
