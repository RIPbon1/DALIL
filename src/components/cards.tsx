"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import type { Business, Category, Destination } from "@/data/types";
import { CAT_ICON, SampleBadge, TYPE_ICON } from "./ui";
import { getDestination } from "@/data/destinations";

/* eslint-disable @next/next/no-img-element */

export function DestinationCard({
  d,
  teaser,
  onClick,
  active,
  href,
  variant = "large",
}: {
  d: Destination;
  teaser?: Category;
  onClick?: () => void;
  active?: boolean;
  href?: string;
  variant?: "large" | "row";
}) {
  const { t, tr } = useI18n();
  const { stats } = usePassport();
  const visited = stats.visited.has(d.slug);
  const first = teaser ? d.categories[teaser][0] : null;

  const inner =
    variant === "large" ? (
      <>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={d.image}
            alt={tr(d.name)}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-transparent to-transparent" />
          {visited && (
            <span className="absolute end-3 top-3 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-forest-900">
              ✓ {t("common.visited")}
            </span>
          )}
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">{tr(d.area)}</p>
            <h3 className="font-display text-2xl font-semibold">{tr(d.name)}</h3>
          </div>
        </div>
        <div className="p-4">
          <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">{tr(d.description)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-forest-700">
            <span className="rounded-full bg-forest-50 px-2.5 py-1">⏱ {tr(d.duration)}</span>
            {d.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-full bg-sand-100 px-2.5 py-1 text-stone-600">
                {t(`interest.${tag}`)}
              </span>
            ))}
          </div>
        </div>
      </>
    ) : (
      <div className="flex gap-3 p-2.5">
        <img src={d.image} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display truncate text-lg font-semibold text-forest-800">{tr(d.name)}</h3>
            {visited && <span className="shrink-0 rounded-full bg-gold-300/40 px-2 py-0.5 text-[10px] font-bold text-gold-600">✓</span>}
          </div>
          <p className="truncate text-xs font-semibold text-gold-600">{tr(d.area)}</p>
          {first ? (
            <p className="mt-1 line-clamp-2 text-xs text-stone-600">
              {CAT_ICON[teaser!]} <b>{tr(first.title)}</b> — {tr(first.text)}
            </p>
          ) : (
            <p className="mt-1 line-clamp-2 text-xs text-stone-600">{tr(d.description)}</p>
          )}
        </div>
      </div>
    );

  const cls = `group block overflow-hidden rounded-3xl border bg-white text-start card-lift ${
    active ? "border-gold-500 ring-2 ring-gold-400/50" : "border-sand-200"
  }`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button onClick={onClick} className={`${cls} w-full`}>
      {inner}
    </button>
  );
}

export function BusinessCard({ b, compact }: { b: Business; compact?: boolean }) {
  const { t, tr } = useI18n();
  const { has } = usePassport();
  const d = getDestination(b.destination);
  const stamped = has("business", b.id);
  return (
    <Link
      href={`/businesses/${b.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold-400/30 bg-white card-lift"
    >
      <div className={`relative overflow-hidden ${compact ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <img
          src={b.image}
          alt={tr(b.name)}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute start-3 top-3 flex gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-forest-800">
            {TYPE_ICON[b.type]} {t(`btype.${b.type}`)}
          </span>
        </div>
        {stamped && (
          <span className="absolute end-3 top-3 rounded-full bg-gold-400 px-2.5 py-1 text-xs font-bold text-forest-900">
            ✓ {t("common.stamped")}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <SampleBadge className="self-start" />
        <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-forest-800">{tr(b.name)}</h3>
        <p className="mt-0.5 text-sm font-semibold text-gold-600">📍 {d ? tr(d.name) : ""}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {b.products.map((p, i) => (
            <span key={i} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-forest-800">
              {tr(p)}
            </span>
          ))}
        </div>
        <span className="mt-auto pt-4 text-sm font-bold text-forest-700">
          {t("biz.viewQr")} →
        </span>
      </div>
    </Link>
  );
}
