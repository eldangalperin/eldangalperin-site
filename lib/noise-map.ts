/** An invented neighbourhood with invented apartments, drawn at one unit per
 *  metre. The scores are the ones the apartment tool gave this data: each source
 *  adds by how loud it is and how close, and only within its own reach. */
export const MAP = { width: 910, height: 895 };

export const LAYERS = ["roads", "building", "schools", "shops"] as const;
export type Layer = (typeof LAYERS)[number];
export type Level = "quiet" | "low" | "medium" | "high";
type Point = readonly number[];
type Text = { he: string; en: string };

/** A road is a line (`d`), anything else a point (`at`); `reach` is in metres. */
export type Source = { id: string; layer: Layer; name: Text; reach: number } & ({ d: string; at?: undefined } | { at: Point; d?: undefined });

export type Flat = {
  name: Text;
  price: number;
  rooms: number;
  sqm: number;
  floor: number;
  at: Point;
  /** What is heard there: how far, how much it adds, and where on the map it is. */
  noise: { source: string; metres: number; adds: number; to: Point }[];
};

/** The score below which each level ends. */
export const LEVELS: { id: Level; below: number }[] = [
  { id: "quiet", below: 1 },
  { id: "low", below: 2.5 },
  { id: "medium", below: 4.5 },
  { id: "high", below: Infinity },
];

export const layerOf = (sourceId: string): Layer => SOURCES.find((s) => s.id === sourceId)!.layer;

export const heardAt = (flat: Flat, on: readonly Layer[]) => flat.noise.filter((n) => on.includes(layerOf(n.source)));

export const scoreOf = (flat: Flat, on: readonly Layer[]) =>
  Math.round(heardAt(flat, on).reduce((sum, n) => sum + n.adds, 0) * 10) / 10;

export const levelOf = (score: number): Level => LEVELS.find((l) => score < l.below)!.id;

export const SOURCES: Source[] = [
  { id: "ganim", layer: "roads", name: { he: "שדרות הגנים", en: "HaGanim Boulevard" }, reach: 80, d: "M192.2 1059.7l-30.4 -89.4l-26.3 -90.5l-21.1 -91.7l-16.5 -93l-13.2 -93.7l-11.5 -94.1l-12.4 -93.9l-15 -93.2l-19.3 -92.3l-24.4 -90.8l-28.9 -89.8l-32.4 -89l-34 -88.5" },
  { id: "shkamim", layer: "roads", name: { he: "דרך השקמים", en: "HaShkamim Road" }, reach: 80, d: "M970.5 1029.3l-33.9 -88.5l-33.3 -88.7l-30.4 -89.5l-26.1 -90.4l-21.2 -91.7l-16.6 -93l-13 -93.7l-11.6 -94.1l-12.3 -93.9l-15.1 -93.3l-19.3 -92.2l-24.4 -90.8l-28.9 -89.8" },
  { id: "kerem", layer: "roads", name: { he: "דרך הכרם", en: "HaKerem Road" }, reach: 80, d: "M-132.1 871.5l121.1 -36.6l119.6 -41.9l119.2 -44.3l119.3 -43.9l120.1 -40l121.7 -34.3l123.3 -27.5l124.8 -21.5l125.9 -17.6l126 -16.6" },
  { id: "maayan", layer: "roads", name: { he: "רחוב המעיין", en: "HaMaayan Street" }, reach: 80, d: "M-230.5 269l121 -36.6l119.7 -41.8l119.2 -44.4l119.3 -43.8l120.1 -40.1l121.7 -34.3l123.3 -27.5l124.8 -21.5l125.9 -17.6l126 -16.6l125.5 -18.9" },
  { id: "dekel", layer: "schools", name: { he: "בית ספר הדקל", en: "HaDekel School" }, reach: 60, at: [577, 216] },
  { id: "rakefet", layer: "schools", name: { he: "גן רקפת", en: "Rakefet Kindergarten" }, reach: 40, at: [236, 572] },
  { id: "narkis", layer: "schools", name: { he: "גן נרקיס", en: "Narkis Kindergarten" }, reach: 40, at: [813, 751] },
  { id: "cafe", layer: "shops", name: { he: "בית קפה בשדרה", en: "Café on the boulevard" }, reach: 25, at: [108, 483] },
  { id: "mall", layer: "shops", name: { he: "מרכז מסחרי", en: "Shopping centre" }, reach: 40, at: [797, 267] },
  { id: "restaurant", layer: "shops", name: { he: "מסעדה", en: "Restaurant" }, reach: 25, at: [413, 676] },
  { id: "grocery", layer: "shops", name: { he: "סופר שכונתי", en: "Local supermarket" }, reach: 25, at: [419, 79] },
  { id: "hazayit", layer: "building", name: { he: "בניין חדש, הזית 14", en: "New building, HaZayit 14" }, reach: 80, at: [545, 502] },
  { id: "haoren", layer: "building", name: { he: "פרויקט מגורים, האורן", en: "Housing project, HaOren" }, reach: 80, at: [-22, 353] },
  { id: "hatamar", layer: "building", name: { he: "תוספת קומות, התמר 3", en: "Added floors, HaTamar 3" }, reach: 80, at: [884, 52] },
  { id: "hashaked", layer: "building", name: { he: "הריסה ובנייה, השקד 8", en: "Demolition and rebuild, HaShaked 8" }, reach: 80, at: [234, 216] },
  { id: "fuel", layer: "shops", name: { he: "תחנת דלק", en: "Petrol station" }, reach: 25, at: [129, 779] },
];

export const FLATS: Flat[] = [
  { name: { he: "הרקפת 7", en: "HaRakefet 7" }, price: 7250, rooms: 3, sqm: 78, floor: 3, at: [422, 78], noise: [{ source: "maayan", metres: 29, adds: 2.23, to: [414, 49] }, { source: "grocery", metres: 4, adds: 0.44, to: [419, 79] }] },
  { name: { he: "הכלנית 14", en: "HaKalanit 14" }, price: 6650, rooms: 3, sqm: 66, floor: 1, at: [177, 158], noise: [{ source: "maayan", metres: 28, adds: 2.27, to: [168, 132] }] },
  { name: { he: "דרך השקמים 11", en: "HaShkamim Road 11" }, price: 6750, rooms: 3, sqm: 66, floor: 2, at: [761, 203], noise: [{ source: "shkamim", metres: 11, adds: 2.72, to: [771, 201] }] },
  { name: { he: "החרצית 21", en: "HaHartzit 21" }, price: 6400, rooms: 3, sqm: 68, floor: 2, at: [605, 228], noise: [{ source: "dekel", metres: 30, adds: 1.29, to: [577, 216] }] },
  { name: { he: "הנרקיס 12", en: "HaNarkis 12" }, price: 6050, rooms: 3, sqm: 66, floor: 2, at: [335, 374], noise: [] },
  { name: { he: "הסביון 27", en: "HaSavyon 27" }, price: 6750, rooms: 3.5, sqm: 79, floor: 5, at: [554, 402], noise: [] },
  { name: { he: "הסביון 36", en: "HaSavyon 36" }, price: 6000, rooms: 3, sqm: 65, floor: 1, at: [574, 554], noise: [{ source: "kerem", metres: 78, adds: 0.95, to: [591, 630] }, { source: "hazayit", metres: 60, adds: 1.43, to: [545, 502] }] },
  { name: { he: "שדרות הגנים 30", en: "HaGanim Boulevard 30" }, price: 7400, rooms: 3, sqm: 80, floor: 1, at: [91, 572], noise: [{ source: "ganim", metres: 10, adds: 2.73, to: [81, 573] }] },
  { name: { he: "הכלנית 2", en: "HaKalanit 2" }, price: 6700, rooms: 2.5, sqm: 68, floor: 6, at: [272, 624], noise: [] },
  { name: { he: "דרך השקמים 18", en: "HaShkamim Road 18" }, price: 6250, rooms: 2.5, sqm: 59, floor: 4, at: [829, 651], noise: [{ source: "shkamim", metres: 13, adds: 2.66, to: [841, 648] }, { source: "kerem", metres: 67, adds: 1.25, to: [817, 585] }] },
  { name: { he: "הרקפת 19", en: "HaRakefet 19" }, price: 6800, rooms: 3.5, sqm: 79, floor: 2, at: [555, 821], noise: [] },
];
