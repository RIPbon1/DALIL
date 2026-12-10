export type Lang = "en" | "ar";
export type L = { en: string; ar: string };

export type Category = "mustVisit" | "mustTry" | "mustExperience" | "hiddenGems";
export const CATEGORIES: Category[] = [
  "mustVisit",
  "mustTry",
  "mustExperience",
  "hiddenGems",
];

export type Interest =
  | "desert"
  | "heritage"
  | "food"
  | "nature"
  | "coast"
  | "adventure";
export const INTERESTS: Interest[] = [
  "desert",
  "heritage",
  "food",
  "nature",
  "coast",
  "adventure",
];

export interface Item {
  id: string;
  title: L;
  text: L;
  /** Approximate hours (experiences only) */
  hours?: number;
  tags?: Interest[];
}

export interface Destination {
  slug: string;
  name: L;
  area: L;
  lat: number;
  lng: number;
  image: string;
  gallery: string[];
  description: L;
  location: L;
  facts: L[];
  duration: L;
  /** Minimum recommended hours on site (used by recommendations) */
  hours: number;
  /** Approximate road distance from Abu Dhabi city, km */
  km: number;
  tags: Interest[];
  /** True for destinations already covered by the Liwa festival crowd */
  festivalZone?: boolean;
  featured?: boolean;
  categories: Record<Category, Item[]>;
}

export type BusinessType =
  | "farm"
  | "honey"
  | "food"
  | "crafts"
  | "shop"
  | "experience";

export interface Business {
  id: string;
  /** Unique code printed on the vendor's single QR code */
  code: string;
  destination: string;
  type: BusinessType;
  name: L;
  description: L;
  products: L[];
  address: L;
  lat: number;
  lng: number;
  image: string;
  gallery: string[];
  /** All businesses in this prototype are demonstration listings */
  sample: boolean;
  /** Set to true only once a real business has been verified */
  verified: boolean;
  hours: L | null;
  phone: string | null;
}
