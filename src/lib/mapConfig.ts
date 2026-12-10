/**
 * Map configuration — works with NO API key.
 *
 * DALIL uses Leaflet with free CARTO raster basemaps, which do not require a key
 * and do not consume any credits. If you do have a CARTO key you can provide it
 * either way (neither is required):
 *   1. Environment:  NEXT_PUBLIC_CARTO_API_KEY=xxxxx   (see .env.example)
 *   2. In the app:   Explore → map ⚙ settings → paste key (kept only in this browser)
 *
 * When present, the key is appended to tile requests as `?api_key=…`.
 * If tiles ever fail to load (blocked network, bad key, offline), the map
 * automatically falls back to OpenStreetMap tiles, and the destination pins
 * always render on top of a sand-coloured background.
 */
export type MapStyleId = "voyager" | "positron" | "dark" | "osm";

export interface MapStyle {
  id: MapStyleId;
  label: { en: string; ar: string };
  url: string;
  subdomains: string;
  attribution: string;
}

const CARTO_ATTR =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

export const MAP_STYLES: MapStyle[] = [
  {
    id: "voyager",
    label: { en: "Voyager (warm)", ar: "فوياجر (دافئ)" },
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    subdomains: "abcd",
    attribution: CARTO_ATTR,
  },
  {
    id: "positron",
    label: { en: "Positron (light)", ar: "بوزيترون (فاتح)" },
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    subdomains: "abcd",
    attribution: CARTO_ATTR,
  },
  {
    id: "dark",
    label: { en: "Dark Matter", ar: "داكن" },
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    subdomains: "abcd",
    attribution: CARTO_ATTR,
  },
  {
    id: "osm",
    label: { en: "OpenStreetMap", ar: "خرائط أوبن ستريت" },
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    subdomains: "abc",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
];

export const ENV_CARTO_KEY = process.env.NEXT_PUBLIC_CARTO_API_KEY ?? "";

export function tileUrlWithKey(style: MapStyle, key: string) {
  if (!key || style.id === "osm") return style.url;
  return `${style.url}?api_key=${encodeURIComponent(key)}`;
}

/** Approximate bounds of Al Dhafra (SW, NE) */
export const DHAFRA_BOUNDS: [[number, number], [number, number]] = [
  [22.6, 51.5],
  [24.7, 54.2],
];
