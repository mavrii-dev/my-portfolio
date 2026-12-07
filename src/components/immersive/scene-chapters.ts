/**
 * The journey.
 *
 * One scene, six framings. The camera travels from a high vista over the canopy
 * down between the trunks, up through the branches, out into a clearing and
 * finally back up toward the horizon as the light turns to dusk.
 *
 * The DOM chapters and the camera keyframes share these ids, so a section
 * scrolling into view and the camera arriving at its framing are the same event.
 */

export type ChapterId =
  | "sky"
  | "grove"
  | "roots"
  | "canopy"
  | "clearing"
  | "horizon";

export type Chapter = {
  id: ChapterId;
  sectionId: string;
  camera: { x: number; y: number; z: number };
  target: { x: number; y: number; z: number };
  fog: number;
  dusk: number;
  growth: number;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "sky",
    sectionId: "ch-sky",
    camera: { x: 0, y: 27, z: 62 },
    target: { x: 0, y: 11, z: -32 },
    fog: 0.0075,
    dusk: 0,
    growth: 0.42,
  },
  {
    id: "grove",
    sectionId: "ch-grove",
    camera: { x: 1.2, y: 3.4, z: 24 },
    target: { x: 0, y: 6.6, z: -30 },
    fog: 0.0125,
    dusk: 0.08,
    growth: 1,
  },
  {
    id: "roots",
    sectionId: "ch-roots",
    camera: { x: -2.4, y: 1.2, z: 13 },
    target: { x: 1.8, y: 3.2, z: -18 },
    fog: 0.016,
    dusk: 0.22,
    growth: 1,
  },
  {
    id: "canopy",
    sectionId: "ch-canopy",
    camera: { x: -1.5, y: 5, z: 5 },
    target: { x: 6, y: 10.5, z: -14 },
    fog: 0.0125,
    dusk: 0.46,
    growth: 1,
  },
  {
    id: "clearing",
    sectionId: "ch-clearing",
    camera: { x: 0, y: 4.2, z: -16 },
    target: { x: 0, y: 7.2, z: -52 },
    fog: 0.0145,
    dusk: 0.74,
    growth: 1,
  },
  {
    id: "horizon",
    sectionId: "ch-horizon",
    camera: { x: 0, y: 13, z: -30 },
    target: { x: 0, y: 11.5, z: -86 },
    fog: 0.009,
    dusk: 1,
    growth: 1,
  },
];

/** The interlude where the forest grows. */
export const GROWTH_SECTION_ID = "ch-growth";

export const AMBIENT_FRAME = {
  camera: { x: 6, y: 13, z: 30 },
  target: { x: 0, y: 6, z: -18 },
  fog: 0.0125,
  dusk: 0.3,
  growth: 1,
};