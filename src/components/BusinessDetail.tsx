"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { getBusiness, businessesFor } from "@/data/businesses";
import { getDestination } from "@/data/destinations";
import { BusinessCard } from "./cards";
import QRCard from "./QRCard";
import { SampleBadge, SectionHeading, TYPE_ICON, directionsUrl } from "./ui";

/* eslint-disable @next/next/no-img-element */

export default function BusinessDetail({ id }: { id: string }) {
  const { t, tr } = useI18n();
  const b = getBusiness(id);
  if (!b) return null;
  const d = getDestination(b.destination);
  const siblings = businessesFor(b.destination).filter((x) => x.id !== b.id);

  return (
    <div>
      <section className="relative h-[46vh] min-h-[340px] overflow-hidden">
        <img src={b.image} alt={tr(b.name)} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/45 to-forest-900/10" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-8 md:px-6">
          <Link href="/businesses" className="mb-4 w-fit rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/25">
            ← {t("nav.businesses")}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <SampleBadge />
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-forest-800">
              {TYPE_ICON[b.type]} {t(`btype.${b.type}`)}
            </span>
            <span className="rounded-full bg-stone-100/90 px-3 py-1 text-xs font-bold text-stone-600">
              {t("biz.notVerified")}
            </span>
          </div>
          <h1 className="font-display mt-3 text-4xl font-semibold text-white md:text-6xl">{tr(b.name)}</h1>
          {d && (
            <Link href={`/explore/${d.slug}`} className="mt-2 w-fit text-lg font-semibold text-gold-300 hover:underline">
              📍 {tr(d.name)} · {tr(d.area)}
            </Link>
          )}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <div className="rounded-3xl border border-gold-400/40 bg-gold-300/15 p-4 text-sm font-medium text-forest-800">
            ◈ {t("biz.sampleNotice")}
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-800">{t("biz.about")}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">{tr(b.description)}</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest-800">{t("biz.products")}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {b.products.map((p, i) => (
                <div key={i} className="rounded-2xl border border-sand-200 bg-white p-4">
                  <img src={i === 0 ? b.image : b.gallery[i - 1] ?? b.image} alt="" loading="lazy" className="mb-3 h-28 w-full rounded-xl object-cover" />
                  <p className="font-semibold text-forest-800">{tr(p)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard icon="📍" title={t("biz.location")}>
              <p>{tr(b.address)}</p>
              <a
                href={directionsUrl(b.lat, b.lng)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex rounded-full bg-forest-700 px-4 py-2 text-xs font-bold text-white hover:bg-forest-800"
              >
                🧭 {t("common.directions")}
              </a>
              <p className="mt-2 text-[11px] text-stone-500">{t("biz.demoPosition")}</p>
            </InfoCard>
            <InfoCard icon="🕒" title={t("biz.hours")}>
              <p>{b.hours ? tr(b.hours) : t("biz.hoursNA")}</p>
            </InfoCard>
            <InfoCard icon="☎️" title={t("biz.contact")}>
              <p>{b.phone ?? t("biz.contactNA")}</p>
            </InfoCard>
            <InfoCard icon="🔖" title={t("biz.checkinTitle")}>
              <p>{t("biz.checkinText")}</p>
            </InfoCard>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[b.image, ...b.gallery].slice(0, 2).map((g, i) => (
              <img key={i} src={g} alt="" loading="lazy" className="aspect-video w-full rounded-3xl object-cover" />
            ))}
          </div>

          {/* How it works */}
          <div className="rounded-3xl bg-forest-800 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("how.title")}</p>
            <ol className="mt-4 grid gap-4 sm:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="rounded-2xl bg-white/10 p-4">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-400 text-sm font-bold text-forest-900">{n}</span>
                  <p className="mt-3 text-sm leading-snug">{t(`how.s${n}`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <QRCard b={b} />
        </aside>
      </section>

      {siblings.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl px-4 md:px-6">
          <SectionHeading title={t("biz.more", { name: d ? tr(d.name) : "" })} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siblings.slice(0, 3).map((s) => (
              <BusinessCard key={s.id} b={s} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function InfoCard({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-5 text-sm text-stone-700">
      <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-600">
        <span className="text-base">{icon}</span>
        {title}
      </p>
      {children}
    </div>
  );
}
