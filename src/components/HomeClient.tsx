"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { destinations, getDestination } from "@/data/destinations";
import { businesses, getBusiness } from "@/data/businesses";
import { getExperience } from "@/data/logic";
import { DestinationCard } from "./cards";
import { PassportPreview } from "./PassportView";
import { SampleBadge, SectionHeading } from "./ui";

/* eslint-disable @next/next/no-img-element */

const FEATURED = ["liwa", "madinat-zayed", "al-mirfa", "sir-bani-yas"];
const EXPERIENCES = ["liwa-camp", "mz-camel-farm", "mirfa-dhow", "gh-farm-walk", "sby-safari", "delma-pearl"];
const PRODUCT_BIZ = ["liwa-date-farm", "liwa-honey", "mz-camel-dairy", "mz-bakery", "mirfa-fish", "liwa-sadu"];

const CALENDAR = [
  { key: "liwaIntl", dest: "tal-moreeb", icon: "🏁" },
  { key: "dhafraFest", dest: "madinat-zayed", icon: "🐪" },
  { key: "water", dest: "al-mirfa", icon: "⛵" },
  { key: "dates", dest: "liwa", icon: "🌴" },
];

export default function HomeClient() {
  const { t, tr } = useI18n();
  const beyond = destinations.filter((d) => !d.festivalZone);

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/90 via-forest-900/55 to-forest-900/10 rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-sand-50 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-6">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-300 backdrop-blur">
              ✦ {t("hero.eyebrow")}
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
              {t("hero.title1")} <br />
              {t("hero.title2")} <br />
              <span className="gold-text">{t("hero.title3")}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-100 md:text-xl">{t("hero.sub")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/explore"
                className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-4 text-base font-bold text-forest-900 shadow-xl shadow-gold-500/30 transition hover:brightness-110 active:scale-[0.98]"
              >
                {t("hero.cta")} →
              </Link>
              <Link
                href="/impact"
                className="rounded-full border border-white/40 bg-white/10 px-8 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                {t("hero.cta2")}
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-white">
              {[
                [String(destinations.length), t("hero.stat.dest")],
                [String(businesses.length), t("hero.stat.biz")],
                ["2", t("hero.stat.lang")],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl font-semibold text-gold-300">{n}</p>
                  <p className="text-xs font-semibold uppercase tracking-widest text-sand-200">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading
          eyebrow={t("home.featured.eyebrow")}
          title={t("home.featured.title")}
          subtitle={t("home.featured.sub")}
          action={
            <Link href="/explore" className="rounded-full border border-forest-700/30 px-5 py-2.5 text-sm font-bold text-forest-800 hover:bg-forest-50">
              {t("home.viewMap")} →
            </Link>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((s) => {
            const d = getDestination(s)!;
            return <DestinationCard key={s} d={d} href={`/explore/${s}`} />;
          })}
        </div>
      </section>

      {/* Experiences */}
      <section className="bg-sand-100 py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading eyebrow={t("home.exp.eyebrow")} title={t("home.exp.title")} subtitle={t("home.exp.sub")} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((id) => {
              const e = getExperience(id)!;
              return (
                <Link
                  key={id}
                  href={`/explore/${e.destination.slug}#mustExperience`}
                  className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-3xl card-lift"
                >
                  <img src={e.destination.gallery[0] ?? e.destination.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/30 to-transparent" />
                  <div className="relative p-5 text-white">
                    <div className="mb-2 flex gap-2 text-[11px] font-bold">
                      <span className="rounded-full bg-white/20 px-2.5 py-1 backdrop-blur">⏱ ~{e.item.hours} h</span>
                      <span className="rounded-full bg-gold-400 px-2.5 py-1 text-forest-900">📍 {tr(e.destination.name)}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold">{tr(e.item.title)}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-sand-200">{tr(e.item.text)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading
          eyebrow={t("home.prod.eyebrow")}
          title={t("home.prod.title")}
          subtitle={t("home.prod.sub")}
          action={<SampleBadge />}
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {PRODUCT_BIZ.map((id) => {
            const b = getBusiness(id)!;
            const d = getDestination(b.destination)!;
            return (
              <Link key={id} href={`/businesses/${id}`} className="group overflow-hidden rounded-3xl border border-gold-400/30 bg-white card-lift">
                <div className="aspect-square overflow-hidden">
                  <img src={b.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-3">
                  <p className="font-display text-base font-semibold leading-tight text-forest-800">{tr(b.products[0])}</p>
                  <p className="mt-1 line-clamp-1 text-[11px] font-semibold text-gold-600">📍 {tr(d.name)}</p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-stone-500">{tr(b.name)}</p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Link href="/businesses" className="inline-flex rounded-full bg-forest-700 px-7 py-3 text-sm font-bold text-white hover:bg-forest-800">
            {t("home.prod.cta")} →
          </Link>
        </div>
      </section>

      {/* Beyond Liwa Festival */}
      <section className="pattern-geo bg-forest-800 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading light eyebrow={t("home.beyond.eyebrow")} title={t("home.beyond.title")} subtitle={t("home.beyond.sub")} />
            <div className="grid gap-3 sm:grid-cols-2">
              {CALENDAR.map((c) => (
                <Link key={c.key} href={`/explore/${c.dest}`} className="rounded-2xl bg-white/10 p-4 backdrop-blur transition hover:bg-white/15">
                  <p className="text-2xl">{c.icon}</p>
                  <p className="mt-1 font-semibold">{t(`cal.${c.key}`)}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-300">{t(`cal.${c.key}.when`)}</p>
                  <p className="mt-1 text-xs text-sand-200">📍 {tr(getDestination(c.dest)!.name)}</p>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-xs text-sand-300">{t("cal.note")}</p>
          </div>
          <div>
            <div className="rounded-3xl bg-white/5 p-6 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("home.beyond.list")}</p>
              <ul className="mt-4 space-y-3">
                {beyond.slice(0, 6).map((d) => (
                  <li key={d.slug}>
                    <Link href={`/explore/${d.slug}`} className="group flex items-center gap-4 rounded-2xl bg-white/5 p-3 transition hover:bg-white/10">
                      <img src={d.image} alt="" loading="lazy" className="h-16 w-16 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg font-semibold">{tr(d.name)}</p>
                        <p className="truncate text-xs text-sand-200">{tr(d.area)}</p>
                      </div>
                      <span className="rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-forest-900">~{d.km} km</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/plan" className="mt-5 flex items-center justify-center rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-bold text-forest-900 hover:brightness-110">
                🧭 {t("home.beyond.cta")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading center eyebrow={t("how.title")} title={t("home.how.title")} subtitle={t("home.how.sub")} />
        <ol className="grid gap-5 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="relative rounded-3xl border border-sand-200 bg-white p-6">
              <span className="font-display absolute -top-4 start-6 grid h-9 w-9 place-items-center rounded-full bg-forest-700 text-base font-bold text-gold-300">{n}</span>
              <p className="mt-3 text-3xl">{["🗺️", "📱", "✅", "🖋️"][n - 1]}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">{t(`how.s${n}`)}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-6 max-w-3xl rounded-2xl bg-gold-300/20 p-4 text-center text-sm font-semibold text-forest-800">
          🤝 {t("home.how.vendor")}
        </p>
      </section>

      {/* Passport preview */}
      <section className="mx-auto max-w-7xl px-4 pb-8 md:px-6">
        <PassportPreview />
      </section>

      {/* Impact CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2rem] border border-gold-400/40 bg-gradient-to-br from-gold-300/30 to-sand-100 p-8 md:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">{t("impact.eyebrow")}</p>
            <h3 className="font-display mt-2 text-3xl font-semibold text-forest-800">{t("home.impact.title")}</h3>
            <p className="mt-2 text-stone-700">{t("home.impact.sub")}</p>
          </div>
          <Link href="/impact" className="rounded-full bg-forest-700 px-8 py-4 text-sm font-bold text-white hover:bg-forest-800">
            📊 {t("hero.cta2")} →
          </Link>
        </div>
      </section>
    </div>
  );
}
