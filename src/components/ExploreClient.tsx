"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import { destinations } from "@/data/destinations";
import { businesses, businessesFor } from "@/data/businesses";
import { CATEGORIES, INTERESTS, type Category, type Interest } from "@/data/types";
import { DestinationCard } from "./cards";
import { CAT_ICON, SampleBadge, TYPE_ICON } from "./ui";

/* eslint-disable @next/next/no-img-element */

const DalilMap = dynamic(() => import("./DalilMap"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-sand-100 text-sm font-semibold text-stone-500">
      Loading map…
    </div>
  ),
});

export default function ExploreClient() {
  const { t, tr } = useI18n();
  const { stats, toggleDestination } = usePassport();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | null>(null);
  const [interest, setInterest] = useState<Interest | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [showBiz, setShowBiz] = useState(true);
  const [tab, setTab] = useState<Category>("mustVisit");

  const filtered = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    return destinations.filter((d) => {
      if (interest && !d.tags.includes(interest)) return false;
      if (!tokens.length) return true;
      const cats = cat ? [cat] : CATEGORIES;
      const hay = [
        d.name.en,
        d.name.ar,
        d.area.en,
        d.area.ar,
        d.tags.join(" "),
        ...cats.flatMap((c) =>
          d.categories[c].map((i) => `${i.title.en} ${i.title.ar} ${i.text.en}`),
        ),
        ...businessesFor(d.slug).flatMap((b) => [
          b.name.en,
          ...b.products.map((p) => `${p.en} ${p.ar}`),
        ]),
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((tk) => hay.includes(tk));
    });
  }, [q, cat, interest]);

  const sel = destinations.find((d) => d.slug === selected) ?? null;
  const selVisited = sel ? stats.visited.has(sel.slug) : false;
  const nearby = sel ? businessesFor(sel.slug) : [];
  const mapBiz = businesses.filter((b) => filtered.some((d) => d.slug === b.destination));

  const pick = (slug: string | null) => {
    setSelected(slug);
    if (slug && cat) setTab(cat);
  };

  return (
    <div className="grid lg:h-[calc(100vh-4rem)] lg:grid-cols-[460px_1fr]">
      {/* Panel */}
      <aside className="order-2 flex flex-col overflow-hidden bg-sand-50 lg:order-1 lg:border-e lg:border-sand-200">
        {!sel ? (
          <>
            <div className="border-b border-sand-200 bg-white/70 p-4 backdrop-blur">
              <h1 className="font-display text-2xl font-semibold text-forest-800">{t("explore.title")}</h1>
              <p className="mt-1 text-sm text-stone-600">{t("explore.sub")}</p>
              <div className="relative mt-3">
                <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2" aria-hidden>🔎</span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("explore.search")}
                  className="w-full rounded-full border border-sand-300 bg-white py-3 pe-4 ps-11 text-sm outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30"
                />
              </div>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-gold-600">{t("explore.category")}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <button
                  onClick={() => setCat(null)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${!cat ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white text-forest-800"}`}
                >
                  {t("common.all")}
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(cat === c ? null : c)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${cat === c ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white text-forest-800"}`}
                  >
                    {CAT_ICON[c]} {t(`cat.${c}`)}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {INTERESTS.map((i) => (
                  <button
                    key={i}
                    onClick={() => setInterest(interest === i ? null : i)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${interest === i ? "border-gold-500 bg-gold-300/50 text-forest-900" : "border-sand-300 bg-white text-stone-600"}`}
                  >
                    {t(`interest.${i}`)}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-stone-600">
                <span>{t("explore.count", { n: filtered.length })}</span>
                <label className="flex cursor-pointer items-center gap-2 font-semibold text-forest-800">
                  <input type="checkbox" checked={showBiz} onChange={(e) => setShowBiz(e.target.checked)} className="accent-forest-700" />
                  {t("explore.showBiz")}
                </label>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {filtered.length === 0 && (
                <p className="rounded-2xl bg-white p-6 text-center text-stone-500">{t("search.none")}</p>
              )}
              {filtered.map((d) => (
                <DestinationCard
                  key={d.slug}
                  d={d}
                  variant="row"
                  teaser={cat ?? undefined}
                  onClick={() => pick(d.slug)}
                />
              ))}
              <Link
                href="/plan"
                className="block rounded-3xl bg-forest-800 p-5 text-white card-lift"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("nav.plan")}</p>
                <p className="font-display mt-1 text-lg font-semibold">{t("explore.planCta")}</p>
                <p className="mt-1 text-sm text-sand-200">{t("explore.planSub")} →</p>
              </Link>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <div className="relative h-52">
              <img src={sel.image} alt={tr(sel.name)} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/10 to-transparent" />
              <button
                onClick={() => pick(null)}
                className="absolute start-3 top-3 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-forest-800 shadow"
              >
                ← {t("explore.back")}
              </button>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">{tr(sel.area)}</p>
                <h2 className="font-display text-3xl font-semibold">{tr(sel.name)}</h2>
              </div>
            </div>
            <div className="space-y-5 p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-forest-50 px-3 py-1.5 text-forest-700">⏱ {tr(sel.duration)}</span>
                <span className="rounded-full bg-forest-50 px-3 py-1.5 text-forest-700">🚗 ~{sel.km} km</span>
              </div>
              <p className="text-sm leading-relaxed text-stone-700">{tr(sel.description)}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleDestination(sel.slug)}
                  className={`flex-1 rounded-full px-4 py-3 text-sm font-bold transition active:scale-[0.98] ${
                    selVisited
                      ? "bg-gold-300/40 text-forest-900 ring-1 ring-gold-500"
                      : "bg-gradient-to-r from-gold-400 to-gold-500 text-forest-900 hover:brightness-110"
                  }`}
                >
                  {selVisited ? `✓ ${t("common.visited")}` : `📍 ${t("dest.markVisited")} (+50)`}
                </button>
                <Link
                  href={`/explore/${sel.slug}`}
                  className="rounded-full bg-forest-700 px-4 py-3 text-sm font-bold text-white hover:bg-forest-800"
                >
                  {t("dest.fullGuide")} →
                </Link>
              </div>

              {/* Category tabs */}
              <div>
                <div className="flex gap-1 overflow-x-auto rounded-2xl bg-sand-100 p-1">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setTab(c)}
                      className={`flex-1 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-bold transition ${
                        tab === c ? "bg-white text-forest-800 shadow" : "text-stone-500"
                      }`}
                    >
                      {CAT_ICON[c]} {t(`cat.${c}`)}
                    </button>
                  ))}
                </div>
                <ul className="mt-3 space-y-2.5">
                  {sel.categories[tab].map((it) => (
                    <li key={it.id} className="rounded-2xl border border-sand-200 bg-white p-3.5">
                      <p className="font-semibold text-forest-800">{tr(it.title)}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-stone-600">{tr(it.text)}</p>
                      {it.hours && <p className="mt-1 text-xs font-semibold text-gold-600">⏱ ~{it.hours} h</p>}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nearby businesses */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-forest-800">{t("dest.nearbyBiz")}</h3>
                  <SampleBadge />
                </div>
                <div className="space-y-2.5">
                  {nearby.map((b) => (
                    <Link
                      key={b.id}
                      href={`/businesses/${b.id}`}
                      className="flex items-center gap-3 rounded-2xl border border-gold-400/30 bg-white p-2.5 card-lift"
                    >
                      <img src={b.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-forest-800">{tr(b.name)}</p>
                        <p className="truncate text-xs text-stone-500">
                          {TYPE_ICON[b.type]} {b.products.map((p) => tr(p)).join(" · ")}
                        </p>
                      </div>
                      <span className="text-forest-700">→</span>
                    </Link>
                  ))}
                  {nearby.length === 0 && <p className="text-sm text-stone-500">{t("dest.noBiz")}</p>}
                </div>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Map */}
      <div className="relative order-1 h-[52vh] lg:order-2 lg:h-full">
        <DalilMap
          destinations={filtered}
          businesses={mapBiz}
          selected={selected}
          visited={stats.visited}
          showBusinesses={showBiz}
          onSelect={pick}
        />
      </div>
    </div>
  );
}
