"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, Tooltip, useMap } from "react-leaflet";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import {
  DHAFRA_BOUNDS,
  ENV_CARTO_KEY,
  MAP_STYLES,
  tileUrlWithKey,
  type MapStyleId,
} from "@/lib/mapConfig";
import type { Business, Destination } from "@/data/types";
import { SampleBadge, TYPE_ICON } from "./ui";

const TAG_ICON: Record<string, string> = {
  desert: "🏜️",
  heritage: "🏺",
  food: "🍯",
  nature: "🦌",
  coast: "🌊",
  adventure: "⛰️",
};

function pinIcon(d: Destination, visited: boolean, active: boolean) {
  const bg = visited ? "#cfa84f" : "#123a2d";
  const emoji = visited ? "✓" : TAG_ICON[d.tags[0]] ?? "📍";
  return L.divIcon({
    className: `dalil-pin ${active ? "active" : ""}`,
    html: `<div class="pin" style="background:${bg}"><span style="color:#fff;font-weight:700">${emoji}</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
  });
}

function bizIcon(b: Business) {
  return L.divIcon({
    className: "dalil-biz",
    html: `<div class="dot">${TYPE_ICON[b.type]}</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function Controller({ target }: { target: Destination | null }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 10), { duration: 0.9 });
    } else {
      map.flyToBounds(DHAFRA_BOUNDS, { duration: 0.9, padding: [20, 20] });
    }
  }, [target, map]);
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 250);
    return () => clearTimeout(t);
  }, [map]);
  return null;
}

export default function DalilMap({
  destinations,
  businesses,
  selected,
  visited,
  showBusinesses,
  onSelect,
}: {
  destinations: Destination[];
  businesses: Business[];
  selected: string | null;
  visited: Set<string>;
  showBusinesses: boolean;
  onSelect: (slug: string) => void;
}) {
  const { t, tr, lang } = useI18n();
  const [styleId, setStyleId] = useState<MapStyleId>(() => {
    if (typeof window === "undefined") return "voyager";
    return (localStorage.getItem("dalil_map_style") as MapStyleId) || "voyager";
  });
  const [userKey, setUserKey] = useState(() =>
    typeof window === "undefined" ? "" : localStorage.getItem("dalil_carto_key") ?? "",
  );
  const [draftKey, setDraftKey] = useState(userKey);
  const [errors, setErrors] = useState(0);
  const [panel, setPanel] = useState(false);

  const key = userKey || ENV_CARTO_KEY;
  const chosen = MAP_STYLES.find((s) => s.id === styleId) ?? MAP_STYLES[0];
  const fellBack = errors >= 5;
  const style = fellBack ? MAP_STYLES[3] : chosen;
  const sel = useMemo(
    () => destinations.find((d) => d.slug === selected) ?? null,
    [destinations, selected],
  );
  const visibleBiz = showBusinesses ? businesses : [];

  const save = () => {
    const k = draftKey.trim();
    setUserKey(k);
    setErrors(0);
    try {
      if (k) localStorage.setItem("dalil_carto_key", k);
      else localStorage.removeItem("dalil_carto_key");
    } catch {
      /* ignore */
    }
  };
  const pickStyle = (id: MapStyleId) => {
    setStyleId(id);
    setErrors(0);
    try {
      localStorage.setItem("dalil_map_style", id);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="relative isolate h-full w-full">
      <MapContainer
        bounds={DHAFRA_BOUNDS}
        boundsOptions={{ padding: [20, 20] }}
        minZoom={6}
        maxZoom={16}
        scrollWheelZoom
        className="h-full w-full"
        attributionControl
      >
        <TileLayer
          key={`${style.id}-${key}`}
          url={tileUrlWithKey(style, key)}
          subdomains={style.subdomains}
          attribution={style.attribution}
          eventHandlers={{ tileerror: () => setErrors((e) => e + 1) }}
        />
        <Controller target={sel} />
        {visibleBiz.map((b) => (
          <Marker key={b.id} position={[b.lat, b.lng]} icon={bizIcon(b)}>
            <Popup>
              <div className="min-w-[170px]">
                <SampleBadge />
                <p className="mt-1.5 font-semibold text-forest-800">{tr(b.name)}</p>
                <p className="text-xs text-stone-500">{tr(b.products[0])}</p>
                <Link href={`/businesses/${b.id}`} className="mt-2 inline-block text-sm font-semibold text-gold-600">
                  {t("map.viewBusiness")} →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
        {destinations.map((d) => (
          <Marker
            key={`${d.slug}-${visited.has(d.slug)}-${selected === d.slug}`}
            position={[d.lat, d.lng]}
            icon={pinIcon(d, visited.has(d.slug), selected === d.slug)}
            eventHandlers={{ click: () => onSelect(d.slug) }}
            zIndexOffset={selected === d.slug ? 1000 : 500}
          >
            <Tooltip direction="top" offset={[0, -32]} opacity={1} permanent={selected === d.slug}>
              <span className="font-semibold">{tr(d.name)}</span>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      {/* Map legend */}
      <div className="pointer-events-none absolute bottom-6 start-3 z-[500] flex flex-col gap-1 rounded-2xl bg-white/90 px-3 py-2 text-[11px] font-semibold text-forest-800 shadow-lg backdrop-blur">
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-full bg-forest-800" />{t("map.legend.dest")}</span>
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-full bg-gold-400" />{t("map.legend.visited")}</span>
        {showBusinesses && (
          <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded bg-gold-400" />{t("map.legend.biz")}</span>
        )}
      </div>

      {/* Map settings (optional CARTO key) */}
      <div className="absolute end-3 top-3 z-[600]" dir={lang === "ar" ? "rtl" : "ltr"}>
        <button
          onClick={() => setPanel((p) => !p)}
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow-lg hover:bg-sand-100"
          aria-label={t("map.settings")}
          title={t("map.settings")}
        >
          ⚙
        </button>
        {panel && (
          <div className="mt-2 w-72 animate-fade-up rounded-2xl bg-white p-4 text-sm shadow-2xl">
            <p className="font-bold text-forest-800">{t("map.settings")}</p>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {MAP_STYLES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => pickStyle(s.id)}
                  className={`rounded-xl border px-2 py-1.5 text-xs font-semibold ${
                    chosen.id === s.id ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 text-forest-800 hover:bg-sand-100"
                  }`}
                >
                  {tr(s.label)}
                </button>
              ))}
            </div>
            <label className="mt-3 block text-xs font-semibold text-stone-600">{t("map.keyLabel")}</label>
            <div className="mt-1 flex gap-1.5">
              <input
                value={draftKey}
                onChange={(e) => setDraftKey(e.target.value)}
                placeholder={t("map.keyPlaceholder")}
                type="password"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-xl border border-sand-300 px-3 py-1.5 text-xs outline-none focus:border-gold-500"
              />
              <button onClick={save} className="rounded-xl bg-gold-400 px-3 text-xs font-bold text-forest-900">
                {t("map.save")}
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-snug text-stone-500">{t("map.keyNote")}</p>
            <p className="mt-2 rounded-lg bg-forest-50 px-2 py-1.5 text-[11px] font-semibold text-forest-700">
              {fellBack ? t("map.status.fallback") : t("map.status.ok", { style: tr(chosen.label) })} ·{" "}
              {key ? t("map.status.key") : t("map.status.nokey")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
