"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import {
  recommend,
  type Rec,
  type TimeBudget,
} from "@/data/logic";
import { CATEGORIES, INTERESTS, type Category, type Interest } from "@/data/types";
import { CAT_ICON } from "./ui";

/* eslint-disable @next/next/no-img-element */

const TIMES: TimeBudget[] = ["short", "half", "full", "multi"];

export default function Recommender({ limit = 4 }: { limit?: number }) {
  const { t, tr } = useI18n();
  const { entries, stats } = usePassport();
  const [interests, setInterests] = useState<Interest[]>(["heritage", "food"]);
  const [time, setTime] = useState<TimeBudget>("full");
  const [cats, setCats] = useState<Category[]>([]);
  const [loc, setLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locState, setLocState] = useState<"idle" | "asking" | "ok" | "denied">("idle");

  const toggle = <T,>(arr: T[], v: T) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

  const recs = useMemo(
    () => recommend({ interests, time, categories: cats, location: loc, entries }).slice(0, limit),
    [interests, time, cats, loc, entries, limit],
  );

  const askLocation = () => {
    if (!navigator.geolocation) {
      setLocState("denied");
      return;
    }
    setLocState("asking");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLoc({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLocState("ok");
      },
      () => setLocState("denied"),
      { timeout: 8000 },
    );
  };

  const reasonText = (r: Rec["reasons"][number]) => {
    if (r.key === "rec.interests") {
      const names = (r.value ?? "")
        .split(",")
        .map((x) => t(`interest.${x}`))
        .join(", ");
      return t("rec.interests", { v: names });
    }
    if (r.key === "rec.fits") return t("rec.fits", { h: r.value ?? "" });
    return t(r.key);
  };

  const liwaDone = stats.visited.has("liwa") || stats.visited.has("tal-moreeb");

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-sm">
        <h3 className="font-display text-xl font-semibold text-forest-800">{t("rec.yourTrip")}</h3>

        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-gold-600">{t("rec.q.interests")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <button
              key={i}
              onClick={() => setInterests((a) => toggle(a, i))}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                interests.includes(i)
                  ? "border-forest-700 bg-forest-700 text-white"
                  : "border-sand-300 bg-sand-50 text-forest-800 hover:border-gold-500"
              }`}
            >
              {t(`interest.${i}`)}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-600">{t("rec.q.time")}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {TIMES.map((x) => (
            <button
              key={x}
              onClick={() => setTime(x)}
              className={`rounded-2xl border px-3 py-2 text-sm font-semibold transition ${
                time === x
                  ? "border-forest-700 bg-forest-700 text-white"
                  : "border-sand-300 bg-sand-50 text-forest-800 hover:border-gold-500"
              }`}
            >
              {t(`time.${x}`)}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-600">{t("rec.q.cats")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCats((a) => toggle(a, c))}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
                cats.includes(c)
                  ? "border-gold-500 bg-gold-300/40 text-forest-900"
                  : "border-sand-300 bg-sand-50 text-forest-800 hover:border-gold-500"
              }`}
            >
              {CAT_ICON[c]} {t(`cat.${c}`)}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-600">{t("rec.q.location")}</p>
        <button
          onClick={askLocation}
          disabled={locState === "asking"}
          className="mt-2 w-full rounded-2xl border border-dashed border-forest-700/40 px-4 py-2.5 text-sm font-semibold text-forest-800 hover:bg-forest-50"
        >
          📍{" "}
          {locState === "ok"
            ? t("rec.loc.ok")
            : locState === "asking"
              ? t("rec.loc.asking")
              : locState === "denied"
                ? t("rec.loc.denied")
                : t("rec.loc.ask")}
        </button>
        <p className="mt-2 text-[11px] text-stone-500">{t("rec.loc.privacy")}</p>
      </div>

      <div>
        {liwaDone && (
          <div className="mb-4 rounded-2xl border border-gold-400/50 bg-gold-300/20 p-4 text-sm font-medium text-forest-800">
            🧭 {t("rec.liwaDone")}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {recs.map((r, idx) => (
            <Link
              key={r.destination.slug}
              href={`/explore/${r.destination.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-sand-200 bg-white card-lift"
            >
              <div className="relative h-36 overflow-hidden">
                <img src={r.destination.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute start-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-forest-800 text-sm font-bold text-gold-300">
                  {idx + 1}
                </span>
                {r.distanceKm !== null && (
                  <span className="absolute end-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-forest-800">
                    ~{r.distanceKm} km
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h4 className="font-display text-xl font-semibold text-forest-800">{tr(r.destination.name)}</h4>
                <p className="text-xs font-semibold text-gold-600">{tr(r.destination.area)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {r.reasons.slice(0, 4).map((x, i) => (
                    <span key={i} className="rounded-full bg-forest-50 px-2.5 py-1 text-[11px] font-semibold text-forest-700">
                      {reasonText(x)}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
