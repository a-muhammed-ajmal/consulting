import type { StaticImageData } from "next/image";
import caredFor from "@/assets/photos/cared-for.jpg";
import conversationChairs from "@/assets/photos/conversation-chairs.jpg";
import deskOrganised from "@/assets/photos/desk-organised.jpg";
import deskOverloaded from "@/assets/photos/desk-overloaded.jpg";
import exactFit from "@/assets/photos/exact-fit.jpg";
import founderWide from "@/assets/photos/founder-wide.jpg";
import fourLayers from "@/assets/photos/four-layers.jpg";
import insightEnvelope from "@/assets/photos/insight-envelope.jpg";
import keyRing from "@/assets/photos/key-ring.jpg";
import notebookDesk from "@/assets/photos/notebook-desk.jpg";
import officeSkyline from "@/assets/photos/office-skyline.jpg";
import ownerToTeam from "@/assets/photos/owner-to-team.jpg";
import pillarsNarrow from "@/assets/photos/pillars-narrow.jpg";
import pillarsWide from "@/assets/photos/pillars-wide.jpg";
import recordsShelf from "@/assets/photos/records-shelf.jpg";
import risingSteps from "@/assets/photos/rising-steps.jpg";
import runsItself from "@/assets/photos/runs-itself.jpg";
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
import threeStands from "@/assets/photos/three-stands.jpg";
import untangled from "@/assets/photos/untangled.jpg";

/**
 * Every photograph and illustration on the public site, in one register.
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
  untangled: { image: untangled, alt: "A tangled blue cord that runs out into one straight line" },
  exactFit: { image: exactFit, alt: "A hand pressing a yellow piece into the last matching gap of a wooden puzzle" },
  caredFor: { image: caredFor, alt: "Four hands watering, planting, and supporting one young tree" },
  insightEnvelope: { image: insightEnvelope, alt: "A paper envelope opening to a yellow light bulb, a chart, a gear, and a paper plane" },
  sectorTrading: { image: sectorTrading, alt: "A warehouse aisle with boxes on tall racks and a yellow pallet jack" },
  sectorProperty: { image: sectorProperty, alt: "White residential buildings with glass balconies and palm trees" },
  sectorContracting: { image: sectorContracting, alt: "Steel pipework with a yellow safety helmet and work gloves in front" },
  /* Explainers: the names are lettered into the picture, so show each one uncropped. All are
     3:2 except `ownerToTeam` (2:1) and `threeStands` (16:9). */
  ownerToTeam: { image: ownerToTeam, alt: "Left to right: an owner buried in paperwork alone at night, the work flowing into one clear system, and a team working together while the owner stands back. Owner-driven, system-driven, team-enabled" },
  runsItself: { image: runsItself, alt: "A small company building with staff working on every floor and a rising arrow on the roof, the owner resting in a deck chair outside, and a gold key on a stand: grows predictably, runs without you, ready to hand over" },
  threeStands: { image: threeStands, alt: "Three stands joined by flowing paths: a compass and plans for management, connected cubes for systems, and a rocket beside rising steps for execution" },
  fourLayers: { image: fourLayers, alt: "A blueprint of one building in four layers, from the ground up: business management, systems thinking, execution, and applied AI on top" },
  roleBoard: { image: serviceTeams, alt: "A team in front of a whiteboard with five cards: A.S.K. hiring, clear roles, decision rights, regular feedback, and fair appraisals" },
  systemsCampus: { image: serviceSystems, alt: "Four stations wired to one central AI chip: S.M.A.R.T. goals, central data, meeting rhythm, and simple SOPs" },
  strategyInstruments: { image: serviceStrategies, alt: "Four instruments on one golden line: a magnet for 80/20 marketing, a compass for clear positioning, three linked rings for cross-functional work, and rising blocks for tiered pricing" },
  startStoryboard: { image: serviceStart, alt: "A three-panel comic: two people talking over coffee, the same two circling the first item on a list, and a team raising three pillars. Book a conversation, agree what to fix first, work across the pillars" },
  conversationChairs: { image: conversationChairs, alt: "Two armchairs facing each other across a small table with coffee and a notebook" },
  keyRing: { image: keyRing, alt: "One ring holding every key, left on a desk in an empty office" },
  recordsShelf: { image: recordsShelf, alt: "Blue record binders on a shelf beside a locked cabinet" },
} as const satisfies Record<string, Photo>;

/** A picture that fills a whole hero band, with its own crop for phones. */
export interface Scene {
  readonly wide: StaticImageData;
  readonly narrow: StaticImageData;
  readonly alt: string;
  /** Size the band to the screen, so the whole hero is seen without scrolling. */
  readonly fitScreen?: boolean;
}

/** Home. Both files start at `--color-brand-tint`, so the band runs into the sky. */
export const PILLARS_SCENE: Scene = {
  wide: pillarsWide,
  narrow: pillarsNarrow,
  alt: "Three blue pillars named Teams, Systems, and Strategies hold up a business as it grows: a small shop marked Start, an office marked Grow, and a tall tower marked Scale, under a rising golden arrow",
  fitScreen: true,
};

/** Services. Three meshed gears: when one sticks, all of them stop. */
export const GEARS_SCENE: Scene = {
  wide: servicesWide,
  narrow: servicesNarrow,
  alt: "Three meshed gears named Teams, Systems, and Strategies, turning together",
};

/** One picture per pillar, keyed by the pillar's anchor id. Each is a different kind of picture. */
export const PILLAR_PHOTOS: Readonly<Record<string, Photo>> = {
  "committed-competent-teams": PHOTOS.roleBoard,
  "simple-sustainable-ai-systems": PHOTOS.systemsCampus,
  "profitable-magnetic-strategies": PHOTOS.strategyInstruments,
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
