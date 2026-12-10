"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { BUSINESS_TYPES, businesses } from "@/data/businesses";
import { destinations } from "@/data/destinations";
import type { BusinessType } from "@/data/types";
import { BusinessCard } from "./cards";
import { SampleBadge, TYPE_ICON } from "./ui";

export default function BusinessesClient() {
  const { t, tr } = useI18n();
  const [q, setQ] = useState("");
  const [type, setType] = useState<BusinessType | null>(null);
  const [dest, setDest] = useState("");

  const list = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    return businesses.filter((b) => {
      if (type && b.type !== type) return false;
      if (dest && b.destination !== dest) return false;
      if (!tokens.length) return true;
      const hay = `${b.name.en} ${b.name.ar} ${b.products.map((p) => `${p.en} ${p.ar}`).join(" ")} ${b.description.en}`.toLowerCase();
      return tokens.every((tk) => hay.includes(tk));
    });
  }, [q, type, dest]);

  return (
    <div>
      <section className="pattern-geo bg-forest-800 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{t("biz.eyebrow")}</p>
          <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold md:text-5xl">{t("biz.title")}</h1>
          <p className="mt-3 max-w-2xl text-sand-200">{t("biz.sub")}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["📱", "biz.how1"],
              ["✅", "biz.how2"],
              ["🖋️", "biz.how3"],
            ].map(([i, k]) => (
              <div key={k} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
                <span className="text-2xl">{i}</span>
                <p className="text-sm font-medium">{t(k)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-3xl border border-gold-400/40 bg-gold-300/15 p-4 text-sm text-forest-800">
          <SampleBadge />
          <span className="font-medium">{t("biz.sampleNotice")}</span>
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_240px]">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("biz.search")}
            className="rounded-full border border-sand-300 bg-white px-5 py-3 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30"
          />
          <select
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="rounded-full border border-sand-300 bg-white px-4 py-3 text-sm font-semibold text-forest-800 outline-none focus:border-gold-500"
          >
            <option value="">{t("biz.allAreas")}</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {tr(d.name)}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setType(null)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold ${!type ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white text-forest-800"}`}
          >
            {t("common.all")}
          </button>
          {BUSINESS_TYPES.map((x) => (
            <button
              key={x}
              onClick={() => setType(type === x ? null : x)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${type === x ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white text-forest-800"}`}
            >
              {TYPE_ICON[x]} {t(`btype.${x}`)}
            </button>
          ))}
        </div>

        <p className="mb-4 text-sm text-stone-600">{t("explore.count", { n: list.length })}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((b) => (
            <BusinessCard key={b.id} b={b} />
          ))}
        </div>
        {list.length === 0 && <p className="py-16 text-center text-stone-500">{t("search.none")}</p>}
      </section>
    </div>
  );
}
