"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "./ui";

/* eslint-disable @next/next/no-img-element */

export default function AboutClient() {
  const { t } = useI18n();
  return (
    <div>
      <section className="relative isolate overflow-hidden py-24">
        <img src="/images/dunes-gold.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-forest-900/80" />
        <div className="mx-auto max-w-4xl px-4 text-center text-white md:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-300">{t("about.eyebrow")}</p>
          <h1 className="font-display mt-3 text-5xl font-semibold md:text-6xl">
            DALIL <span className="gold-text">· دليل</span>
          </h1>
          <p className="mt-5 text-xl leading-relaxed text-sand-100">{t("about.lead")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/impact" className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-bold text-forest-900">
              📊 {t("hero.cta2")}
            </Link>
            <Link href="/explore" className="rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur">
              {t("hero.cta")}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 md:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-sand-200 bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{t("about.problem")}</p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-forest-800">{t("about.problemTitle")}</h2>
            <p className="mt-3 leading-relaxed text-stone-700">{t("about.problemText")}</p>
          </div>
          <div className="rounded-3xl bg-forest-800 p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("about.solution")}</p>
            <h2 className="font-display mt-2 text-3xl font-semibold">{t("about.solutionTitle")}</h2>
            <p className="mt-3 leading-relaxed text-sand-100">{t("about.solutionText")}</p>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow={t("about.pillars")} title={t("about.pillarsTitle")} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["🧭", "about.p1"],
              ["🏪", "about.p2"],
              ["🛂", "about.p3"],
              ["📊", "about.p4"],
            ].map(([i, k]) => (
              <div key={k} className="rounded-3xl border border-sand-200 bg-white p-6 card-lift">
                <p className="text-3xl">{i}</p>
                <h3 className="font-display mt-3 text-xl font-semibold text-forest-800">{t(k)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{t(`${k}.d`)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-gold-300/20 p-8 md:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{t("about.vendor")}</p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-forest-800">{t("about.vendorTitle")}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <ul className="space-y-2 text-stone-700">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="text-forest-600">✓</span>
                  {t(`about.v${n}`)}
                </li>
              ))}
            </ul>
            <ul className="space-y-2 text-stone-700">
              {[4, 5, 6].map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="text-forest-600">✓</span>
                  {t(`about.v${n}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-sand-200 bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{t("about.integrity")}</p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-forest-800">{t("about.integrityTitle")}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-stone-700">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="text-gold-600">◈</span>
                  {t(`about.i${n}`)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-sand-200 bg-white p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{t("about.tech")}</p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-forest-800">{t("about.techTitle")}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Next.js", "React", "Tailwind CSS", "PostgreSQL · Drizzle", "Leaflet + CARTO", "Recharts", "QR codes", "EN / العربية"].map((x) => (
                <span key={x} className="rounded-full bg-forest-50 px-3.5 py-1.5 text-xs font-bold text-forest-700">
                  {x}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">{t("about.techText")}</p>
          </div>
        </div>

        <div className="rounded-3xl bg-forest-800 p-8 text-center text-white md:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("about.track")}</p>
          <h2 className="font-display mt-2 text-3xl font-semibold md:text-4xl">{t("about.trackTitle")}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sand-100">{t("about.trackText")}</p>
        </div>
      </div>
    </div>
  );
}
