import type { StaticImageData } from "next/image";
import conversationChairs from "@/assets/photos/conversation-chairs.jpg";
import deskOrganised from "@/assets/photos/desk-organised.jpg";
import deskOverloaded from "@/assets/photos/desk-overloaded.jpg";
import founderWide from "@/assets/photos/founder-wide.jpg";
import keyRing from "@/assets/photos/key-ring.jpg";
import notebookDesk from "@/assets/photos/notebook-desk.jpg";
import officeSkyline from "@/assets/photos/office-skyline.jpg";
import openOffice from "@/assets/photos/open-office.jpg";
import pillarsNarrow from "@/assets/photos/pillars-narrow.jpg";
import pillarsWide from "@/assets/photos/pillars-wide.jpg";
import recordsShelf from "@/assets/photos/records-shelf.jpg";
import risingSteps from "@/assets/photos/rising-steps.jpg";
import sectorContracting from "@/assets/photos/sector-contracting.jpg";
import sectorProperty from "@/assets/photos/sector-property.jpg";
import sectorTrading from "@/assets/photos/sector-trading.jpg";
import serviceStart from "@/assets/photos/service-start.jpg";
import serviceStrategies from "@/assets/photos/service-strategies.jpg";
import serviceSystems from "@/assets/photos/service-systems.jpg";
import serviceTeams from "@/assets/photos/service-teams.jpg";
import servicesNarrow from "@/assets/photos/services-narrow.jpg";
import servicesWide from "@/assets/photos/services-wide.jpg";
import skylineNight from "@/assets/photos/skyline-night.jpg";
import strategyCards from "@/assets/photos/strategy-cards.jpg";
import systemsLaptop from "@/assets/photos/systems-laptop.jpg";

/**
 * Every photograph on the public site, in one register.
 *
 * Static imports, so each file carries its own dimensions, blur placeholder, and
 * content-hashed URL. `founderWide` is the founder; every other scene is
 * AI-generated. None shows a client, a project, a result, or the practice's own
 * premises, and no alt text or caption may say so.
 */
export interface Photo {
  readonly image: StaticImageData;
  /** What the picture shows. Never a claim about the business. */
  readonly alt: string;
  /** CSS object-position, for photographs whose subject sits off-centre. */
  readonly position?: string;
}

export const PHOTOS = {
  founderWide: { image: founderWide, alt: "Muhammed Ajmal, Business Consultant, Dubai", position: "50% 0%" },
  officeSkyline: { image: officeSkyline, alt: "A bright meeting table beside tall windows overlooking the Dubai skyline" },
  skylineNight: { image: skylineNight, alt: "The Dubai skyline at night", position: "70% 72%" },
  deskOverloaded: { image: deskOverloaded, alt: "A desk late at night, crowded with stacked folders, loose papers, and cables" },
  deskOrganised: { image: deskOrganised, alt: "An orderly desk in morning light with a laptop, a row of folders, and a planning board" },
  risingSteps: { image: risingSteps, alt: "A white staircase rising in even steps to an open doorway and blue sky" },
  notebookDesk: { image: notebookDesk, alt: "An open notebook and pen beside a stack of books at a window" },
  openOffice: { image: openOffice, alt: "An open-plan office with tidy desks and tall windows" },
  systemsLaptop: { image: systemsLaptop, alt: "A laptop showing a simple workflow of connected blocks" },
  strategyCards: { image: strategyCards, alt: "Two hands arranging blue and yellow cards into a path beside a compass and notebook" },
  sectorTrading: { image: sectorTrading, alt: "A warehouse aisle with boxes on tall racks and a yellow pallet jack" },
  sectorProperty: { image: sectorProperty, alt: "White residential buildings with glass balconies and palm trees" },
  sectorContracting: { image: sectorContracting, alt: "Steel pipework with a yellow safety helmet and work gloves in front" },
  /* Explainers: the names are lettered into the picture, so show them at 3:2, uncropped. */
  crewRowing: { image: serviceTeams, alt: "Five rowers in one boat pulling in time, seen from above, named A.S.K. hiring, Role clarity, Authority, Performance, and Appraisals" },
  paperworkMachine: { image: serviceSystems, alt: "A friendly machine turns a heap of loose papers into neat folders and a clear dashboard: fragmented data, then AI and automation, then clear dashboards" },
  strategyFunnel: { image: serviceStrategies, alt: "A paper funnel draws people in at the top, marked Magnetic, and pours out gold coins, marked Profitable, through Marketing, Positioning, Optimizing, and Pricing" },
  threeStopRoad: { image: serviceStart, alt: "A desert road with three numbered stops: book a conversation, agree what to fix first, work across the pillars" },
  conversationChairs: { image: conversationChairs, alt: "Two armchairs facing each other across a small table with coffee and a notebook" },
  keyRing: { image: keyRing, alt: "One ring holding every key, left on a desk in an empty office" },
  recordsShelf: { image: recordsShelf, alt: "Blue record binders on a shelf beside a locked cabinet" },
} as const satisfies Record<string, Photo>;

/** A picture that fills a whole hero band, with its own crop for phones. */
export interface Scene {
  readonly wide: StaticImageData;
  readonly narrow: StaticImageData;
  readonly alt: string;
}

/** Home. Both files start at `--color-brand-tint`, so the band runs into the sky. */
export const PILLARS_SCENE: Scene = {
  wide: pillarsWide,
  narrow: pillarsNarrow,
  alt: "Three blue pillars named Teams, Systems, and Strategies hold up a business as it grows: a small shop marked Start, an office marked Grow, and a tall tower marked Scale, under a rising golden arrow",
};

/** Services. Three meshed gears: when one sticks, all of them stop. */
export const GEARS_SCENE: Scene = {
  wide: servicesWide,
  narrow: servicesNarrow,
  alt: "Three meshed gears named Teams, Systems, and Strategies, turning together",
};

/** One picture per pillar, keyed by the pillar's anchor id. Each is a different kind of picture. */
export const PILLAR_PHOTOS: Readonly<Record<string, Photo>> = {
  "committed-competent-teams": PHOTOS.crewRowing,
  "simple-sustainable-ai-systems": PHOTOS.paperworkMachine,
  "profitable-magnetic-strategies": PHOTOS.strategyFunnel,
};

const ARTICLE_COVERS: Readonly<Record<string, Photo>> = {
  "building-a-successful-and-scalable-business": PHOTOS.risingSteps,
  "building-beyond-founder-dependency": PHOTOS.keyRing,
};

/** An article's cover. A new article without its own cover still gets a picture. */
export function articleCover(slug: string): Photo {
  return ARTICLE_COVERS[slug] ?? PHOTOS.notebookDesk;
}

const CATEGORY_COVERS: Readonly<Record<string, Photo>> = {
  "founder-led-operations": PHOTOS.deskOrganised,
};

export function categoryCover(slug: string): Photo {
  return CATEGORY_COVERS[slug] ?? PHOTOS.notebookDesk;
}
