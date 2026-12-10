"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import { destinations, getDestination } from "@/data/destinations";
import { businessesFor } from "@/data/businesses";
import { CATEGORIES } from "@/data/types";
import { BusinessCard, DestinationCard } from "./cards";
import { CAT_COLOR, CAT_ICON, SampleBadge, SectionHeading, directionsUrl } from "./ui";

/* eslint-disable @next/next/no-img-element */

export default function DestinationDetail({ slug }: { slug: string }) {
  const { t, tr } = useI18n();
  const { stats, toggleDestination, has, toggleExperience } = usePassport();
  const d = getDestination(slug);
  if (!d) return null;
  const visited = stats.visited.has(d.slug);
  const biz = businessesFor(d.slug);
  const others = destinations.filter((x) => x.slug !== d.slug && !stats.visited.has(x.slug)).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[62vh] min-h-[440px] overflow-hidden">
        <img src={d.image} alt={tr(d.name)} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/40 to-forest-900/20" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 md:px-6">
          <Link href="/explore" className="mb-4 w-fit rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/25">
            ← {t("nav.explore")}
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{tr(d.area)}</p>
          <h1 className="font-display mt-2 text-5xl font-semibold text-white md:text-7xl">{tr(d.name)}</h1>
          <p className="mt-3 max-w-2xl text-lg text-sand-100">{tr(d.description)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => toggleDestination(d.slug)}
              className={`rounded-full px-6 py-3 text-sm font-bold transition active:scale-[0.98] ${
                visited ? "bg-white text-forest-800" : "bg-gradient-to-r from-gold-400 to-gold-500 text-forest-900 hover:brightness-110"
              }`}
            >
              {visited ? `✓ ${t("common.visited")}` : `📍 ${t("dest.markVisited")} (+50)`}
            </button>
            <a
              href={directionsUrl(d.lat, d.lng)}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/15 px-6 py-3 text-sm font-bold text-white backdrop-blur hover:bg-white/25"
            >
              🧭 {t("common.directions")}
            </a>
          </div>
        </div>
      </section>

      {/* Quick info */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 md:px-6">
        <div className="relative grid gap-4 rounded-3xl bg-white p-6 shadow-xl md:grid-cols-4">
          <Info icon="📍" label={t("dest.location")} value={tr(d.location)} />
          <Info icon="⏱" label={t("dest.duration")} value={tr(d.duration)} />
          <Info icon="🚗" label={t("dest.fromAD")} value={`~${d.km} km`} />
          <Info icon="🧭" label={t("dest.coords")} value={`${d.lat.toFixed(2)}°N, ${d.lng.toFixed(2)}°E`} note={t("dest.coordsNote")} />
        </div>
      </section>

      {/* Facts + gallery */}
      <section className="mx-auto mt-14 grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={t("dest.facts")} title={t("dest.factsTitle")} />
          <ul className="space-y-3">
            {d.facts.map((f, i) => (
              <li key={i} className="flex gap-3 rounded-2xl border border-sand-200 bg-white p-4">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-300/40 text-sm font-bold text-gold-600">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-stone-700">{tr(f)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="grid grid-cols-3 grid-rows-2 gap-3">
            <img src={d.image} alt="" className="col-span-2 row-span-2 h-full w-full rounded-3xl object-cover" />
            {d.gallery.slice(0, 2).map((g, i) => (
              <img key={i} src={g} alt="" loading="lazy" className="aspect-square h-full w-full rounded-3xl object-cover" />
            ))}
          </div>
          <p className="mt-2 text-xs text-stone-500">📷 {t("dest.photoNote")}</p>
        </div>
      </section>

      {/* Local businesses */}
      <section className="mt-16 bg-gradient-to-b from-gold-300/25 to-sand-100 py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow={t("dest.localBiz")}
            title={t("dest.nearbyBizTitle", { name: tr(d.name) })}
            subtitle={t("dest.nearbyBizSub")}
            action={<SampleBadge />}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {biz.map((b) => (
              <BusinessCard key={b.id} b={b} />
            ))}
          </div>
          {biz.length === 0 && <p className="text-stone-600">{t("dest.noBiz")}</p>}
        </div>
      </section>

      {/* Four categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <nav className="no-print sticky top-16 z-30 -mx-4 mb-8 flex gap-2 overflow-x-auto bg-sand-50/90 px-4 py-3 backdrop-blur md:mx-0 md:rounded-full md:px-3">
          {CATEGORIES.map((c) => (
            <a
              key={c}
              href={`#${c}`}
              className="whitespace-nowrap rounded-full border border-forest-700/20 bg-white px-4 py-2 text-sm font-bold text-forest-800 hover:bg-forest-50"
            >
              {CAT_ICON[c]} {t(`cat.${c}`)}
            </a>
          ))}
        </nav>

        <div className="space-y-14">
          {CATEGORIES.map((c) => (
            <div key={c} id={c} className="scroll-mt-32">
              <div className="mb-5 flex items-center gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-2xl text-xl ${CAT_COLOR[c]}`}>{CAT_ICON[c]}</span>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-forest-800 md:text-3xl">{t(`cat.${c}`)}</h2>
                  <p className="text-sm text-stone-600">{t(`cat.${c}.desc`)}</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {d.categories[c].map((it) => {
                  const done = has("experience", it.id);
                  return (
                    <article key={it.id} className="flex flex-col rounded-3xl border border-sand-200 bg-white p-5">
                      <h3 className="font-display text-xl font-semibold text-forest-800">{tr(it.title)}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{tr(it.text)}</p>
                      {c === "mustExperience" && (
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-gold-600">⏱ ~{it.hours} h</span>
                          <button
                            onClick={() => toggleExperience(it.id)}
                            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                              done ? "bg-forest-700 text-white" : "bg-gold-300/40 text-forest-900 hover:bg-gold-300/70"
                            }`}
                          >
                            {done ? `✓ ${t("common.completed")}` : `${t("dest.markDone")} (+75)`}
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
              {c === "mustTry" && biz.length > 0 && (
                <div className="mt-4 rounded-3xl border border-gold-400/40 bg-gold-300/15 p-5">
                  <p className="text-sm font-bold text-forest-800">🛒 {t("dest.whereToBuy")}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {biz.flatMap((b) =>
                      b.products.slice(0, 2).map((p, i) => (
                        <Link
                          key={`${b.id}-${i}`}
                          href={`/businesses/${b.id}`}
                          className="rounded-full border border-gold-400/50 bg-white px-3.5 py-1.5 text-xs font-semibold text-forest-800 hover:bg-gold-300/30"
                        >
                          {tr(p)} · <span className="text-gold-600">{tr(b.name)}</span>
                        </Link>
                      )),
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading eyebrow={t("dest.next")} title={t("dest.nextTitle")} />
          <div className="grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <DestinationCard key={o.slug} d={o} href={`/explore/${o.slug}`} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Info({ icon, label, value, note }: { icon: string; label: string; value: string; note?: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-forest-50 text-lg">{icon}</span>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-gold-600">{label}</p>
        <p className="text-sm font-semibold text-forest-800">{value}</p>
        {note && <p className="text-[11px] text-stone-500">{note}</p>}
      </div>
    </div>
  );
}
