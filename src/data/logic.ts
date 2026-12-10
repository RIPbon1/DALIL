import { destinations } from "./destinations";
import { businesses, getBusiness } from "./businesses";
import type { Category, Destination, Interest, Item } from "./types";

export const POINTS = { destination: 50, business: 100, experience: 75 } as const;

export type EntryKind = "destination" | "business" | "experience";
export interface Entry {
  kind: EntryKind;
  ref: string;
  points: number;
  via?: string;
  createdAt?: string;
}

export interface ExperienceRef {
  item: Item;
  destination: Destination;
}

export const allExperiences: ExperienceRef[] = destinations.flatMap((d) =>
  d.categories.mustExperience.map((item) => ({ item, destination: d })),
);

export const getExperience = (id: string) =>
  allExperiences.find((e) => e.item.id === id);

export const FOODISH = ["food", "farm", "honey"] as const;

/** ---- Achievements ---- */
export interface Achievement {
  id: string;
  icon: string;
  current: number;
  target: number;
  unlocked: boolean;
}

export function computeStats(entries: Entry[]) {
  const visited = new Set(
    entries.filter((e) => e.kind === "destination").map((e) => e.ref),
  );
  const biz = entries.filter((e) => e.kind === "business").map((e) => e.ref);
  const exps = entries.filter((e) => e.kind === "experience").map((e) => e.ref);
  const points = entries.reduce((s, e) => s + e.points, 0);
  const total = destinations.length;
  const pct = Math.round((visited.size / total) * 100);
  return { visited, biz, exps, points, total, pct };
}

export function computeAchievements(entries: Entry[]): Achievement[] {
  const { visited, biz, exps } = computeStats(entries);
  const desertVisited = destinations.filter(
    (d) => visited.has(d.slug) && d.tags.includes("desert"),
  ).length;
  const heritageExps = exps.filter((id) =>
    getExperience(id)?.item.tags?.includes("heritage"),
  ).length;
  const foodBiz = biz.filter((id) => {
    const b = getBusiness(id);
    return b && (FOODISH as readonly string[]).includes(b.type);
  }).length;
  const mk = (
    id: string,
    icon: string,
    current: number,
    target: number,
  ): Achievement => ({
    id,
    icon,
    current: Math.min(current, target),
    target,
    unlocked: current >= target,
  });
  return [
    mk("desertExplorer", "🏜️", desertVisited, 2),
    mk("heritageDiscoverer", "🏺", heritageExps, 2),
    mk("foodEnthusiast", "🍯", foodBiz, 2),
    mk("communitySupporter", "🤝", biz.length, 3),
    mk("dhafraExplorer", "🧭", visited.size, 5),
  ];
}

/** ---- Recommendations ---- */
export type TimeBudget = "short" | "half" | "full" | "multi";
export const TIME_HOURS: Record<TimeBudget, number> = {
  short: 3,
  half: 5,
  full: 10,
  multi: 30,
};

export interface RecInput {
  interests: Interest[];
  time: TimeBudget;
  categories: Category[];
  location: { lat: number; lng: number } | null;
  entries: Entry[];
}

export interface Rec {
  destination: Destination;
  score: number;
  reasons: { key: string; value?: string }[];
  distanceKm: number | null;
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

const ABU_DHABI = { lat: 24.4539, lng: 54.3773 };

export function recommend(input: RecInput): Rec[] {
  const { visited } = computeStats(input.entries);
  const liwaVisited = visited.has("liwa") || visited.has("tal-moreeb");
  const budget = TIME_HOURS[input.time];
  const origin = input.location ?? ABU_DHABI;

  const recs = destinations.map((d): Rec => {
    let score = 0;
    const reasons: Rec["reasons"] = [];

    const matched = d.tags.filter((t) => input.interests.includes(t));
    score += matched.length * 3;
    if (matched.length) reasons.push({ key: "rec.interests", value: matched.join(",") });

    const expMatch = d.categories.mustExperience.filter((e) =>
      e.tags?.some((t) => input.interests.includes(t)),
    ).length;
    score += expMatch;

    // Preferred categories: reward destinations that have many items there.
    for (const c of input.categories) score += d.categories[c].length * 0.5;
    if (input.categories.length)
      reasons.push({ key: "rec.categories" });

    // Travel time vs available time (approx. 80 km/h, one way).
    const distanceKm = input.location
      ? Math.round(haversineKm(origin, d) * 1.25)
      : d.km;
    const travelH = distanceKm / 80;
    const needed = travelH * 2 + d.hours;
    if (input.time !== "multi") {
      if (needed <= budget) {
        score += 3;
        reasons.push({ key: "rec.fits", value: String(Math.max(1, Math.round(travelH))) });
      } else {
        score -= Math.min(6, (needed - budget) * 1.2);
      }
    } else {
      score += 1;
    }
    if (input.location) score += Math.max(0, 4 - distanceKm / 60);

    if (visited.has(d.slug)) {
      score -= 8;
      reasons.length = 0;
      reasons.push({ key: "rec.visited" });
    } else {
      score += 4;
      reasons.push({ key: "rec.new" });
    }

    if (liwaVisited && !d.festivalZone && !visited.has(d.slug)) {
      score += 3;
      reasons.push({ key: "rec.beyondLiwa" });
    }
    if (!d.festivalZone) {
      score += 1;
      reasons.push({ key: "rec.offFestival" });
    }

    return {
      destination: d,
      score,
      reasons,
      distanceKm: distanceKm ?? null,
    };
  });

  return recs.sort((a, b) => b.score - a.score);
}

/** ---- Search ---- */
export interface SearchHit {
  type: "destination" | "business" | "item";
  href: string;
  title: { en: string; ar: string };
  sub: { en: string; ar: string };
  image?: string;
  haystack: string;
}

export function buildSearchIndex(): SearchHit[] {
  const hits: SearchHit[] = [];
  for (const d of destinations) {
    hits.push({
      type: "destination",
      href: `/explore/${d.slug}`,
      title: d.name,
      sub: d.area,
      image: d.image,
      haystack: `${d.name.en} ${d.name.ar} ${d.area.en} ${d.area.ar} ${d.tags.join(" ")}`.toLowerCase(),
    });
    for (const cat of Object.keys(d.categories) as Category[]) {
      for (const it of d.categories[cat]) {
        hits.push({
          type: "item",
          href: `/explore/${d.slug}#${cat}`,
          title: it.title,
          sub: d.name,
          image: d.image,
          haystack: `${it.title.en} ${it.title.ar} ${it.text.en} ${it.text.ar} ${d.name.en}`.toLowerCase(),
        });
      }
    }
  }
  for (const b of businesses) {
    hits.push({
      type: "business",
      href: `/businesses/${b.id}`,
      title: b.name,
      sub: b.products[0],
      image: b.image,
      haystack: `${b.name.en} ${b.name.ar} ${b.type} ${b.products.map((p) => `${p.en} ${p.ar}`).join(" ")} ${b.destination}`.toLowerCase(),
    });
  }
  return hits;
}

export interface ProductRef {
  key: string;
  product: { en: string; ar: string };
  businessId: string;
  destination: string;
  image: string;
}

export const allProducts: ProductRef[] = businesses.flatMap((b) =>
  b.products.slice(0, 1).map((p, i) => ({
    key: `${b.id}-${i}`,
    product: p,
    businessId: b.id,
    destination: b.destination,
    image: b.image,
  })),
);
