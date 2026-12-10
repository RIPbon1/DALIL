"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useI18n } from "@/lib/i18n";
import { destinations } from "@/data/destinations";
import { DataBadge, SectionHeading } from "./ui";

interface Impact {
  participatingSample: number;
  participatingVerified: number;
  visitors: number;
  checkins: number;
  verifiedCheckins: number;
  destinationMarks: number;
  destinationsExplored: number;
  businessesDiscovered: number;
  repeatVisitors: number;
  byDestination: { slug: string; visits: number; checkins: number }[];
}

/**
 * SIMULATED scenario — illustrative shares of visits, NOT measurements and NOT
 * a forecast. It exists only to show how the dashboard visualises distribution.
 */
const SIM_BASELINE: Record<string, number> = {
  liwa: 38, "tal-moreeb": 34, "madinat-zayed": 10, "al-mirfa": 6, ghayathi: 3,
  "al-sila": 1, "jebel-dhanna": 3, "sir-bani-yas": 4, delma: 1,
};
const SIM_SCENARIO: Record<string, number> = {
  liwa: 20, "tal-moreeb": 14, "madinat-zayed": 14, "al-mirfa": 13, ghayathi: 9,
  "al-sila": 6, "jebel-dhanna": 8, "sir-bani-yas": 10, delma: 6,
};
const COLORS = ["#123a2d", "#cfa84f", "#2f7f63", "#c9a971", "#1a4f3e", "#e0c37a", "#7fb298", "#967330", "#0b261d"];

const short = (s: string) => s.split(" (")[0].replace(" Island", "").replace(" جزيرة", "");

function simWeekly() {
  // deterministic wave so SSR/CSR match
  return Array.from({ length: 12 }, (_, i) => ({
    week: `W${i + 1}`,
    inland: Math.round(40 + i * 3 + Math.sin(i) * 5),
    coast: Math.round(14 + i * 3.5 + Math.cos(i / 1.5) * 3),
    islands: Math.round(6 + i * 2.2 + Math.sin(i / 2) * 2),
  }));
}

export default function ImpactDashboard() {
  const { t, tr } = useI18n();
  const [data, setData] = useState<Impact | null>(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    fetch("/api/impact")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setErr(true));
  }, []);

  const live = destinations.map((d) => {
    const r = data?.byDestination.find((x) => x.slug === d.slug);
    return { name: short(tr(d.name)), visits: r?.visits ?? 0, checkins: r?.checkins ?? 0 };
  });
  const hasLive = live.some((x) => x.visits || x.checkins);

  const sim = destinations.map((d) => ({
    name: short(tr(d.name)),
    baseline: SIM_BASELINE[d.slug],
    scenario: SIM_SCENARIO[d.slug],
  }));
  const topBase = SIM_BASELINE.liwa + SIM_BASELINE["tal-moreeb"];
  const topScen = SIM_SCENARIO.liwa + SIM_SCENARIO["tal-moreeb"];
  const pie = destinations.map((d, i) => ({ name: short(tr(d.name)), value: SIM_SCENARIO[d.slug], fill: COLORS[i % COLORS.length] }));

  const kpis: { label: string; value: string; note: string; badge: "live" | "simulated" | "verified" | "pending" }[] = [
    {
      label: t("impact.k.businesses"),
      value: data ? `${data.participatingSample}` : "…",
      note: t("impact.k.businessesNote", { n: data?.participatingVerified ?? 0 }),
      badge: "simulated",
    },
    { label: t("impact.k.checkins"), value: data ? String(data.checkins) : "…", note: t("impact.k.checkinsNote", { n: data?.verifiedCheckins ?? 0 }), badge: "live" },
    { label: t("impact.k.destinations"), value: data ? `${data.destinationsExplored}/${destinations.length}` : "…", note: t("impact.k.destinationsNote"), badge: "live" },
    { label: t("impact.k.discovered"), value: data ? String(data.businessesDiscovered) : "…", note: t("impact.k.discoveredNote"), badge: "live" },
    {
      label: t("impact.k.repeat"),
      value: data ? (data.repeatVisitors > 0 ? String(data.repeatVisitors) : "—") : "…",
      note: data && data.repeatVisitors > 0 ? t("impact.k.repeatNote") : t("impact.k.repeatNA"),
      badge: data && data.repeatVisitors > 0 ? "live" : "pending",
    },
    { label: t("impact.k.tx"), value: "—", note: t("impact.k.txNote"), badge: "pending" },
  ];

  return (
    <div>
      <section className="pattern-geo bg-forest-800 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{t("impact.eyebrow")}</p>
          <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold md:text-5xl">{t("impact.title")}</h1>
          <p className="mt-3 max-w-2xl text-sand-200">{t("impact.sub")}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-4">
            {(["verified", "live", "simulated", "pending"] as const).map((k) => (
              <div key={k} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <DataBadge kind={k} />
                <p className="mt-2 text-sm text-sand-100">{t(`impact.legend.${k}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 md:px-6">
        {/* A — Recorded */}
        <section>
          <SectionHeading eyebrow={t("impact.a.eyebrow")} title={t("impact.a.title")} subtitle={t("impact.a.sub")} action={<DataBadge kind="live" />} />
          {err && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{t("impact.error")}</p>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-3xl border border-sand-200 bg-white p-6">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{k.label}</p>
                  <DataBadge kind={k.badge} />
                </div>
                <p className="font-display mt-3 text-5xl font-semibold text-forest-800">{k.value}</p>
                <p className="mt-2 text-xs leading-relaxed text-stone-500">{k.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-6">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-forest-800">{t("impact.a.chart")}</h3>
              <DataBadge kind="live" />
            </div>
            <p className="mb-4 text-sm text-stone-600">{t("impact.a.chartSub")}</p>
            {hasLive ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={live} margin={{ top: 8, right: 8, left: -16, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ebdcbd" />
                    <XAxis dataKey="name" interval={0} angle={-25} textAnchor="end" tick={{ fontSize: 11 }} height={60} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend verticalAlign="top" />
                    <Bar dataKey="visits" name={t("impact.series.visits")} fill="#123a2d" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="checkins" name={t("impact.series.checkins")} fill="#cfa84f" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-gold-400 bg-gold-300/10 p-8 text-center">
                <p className="text-3xl">📱</p>
                <p className="mt-2 font-semibold text-forest-800">{t("impact.a.empty")}</p>
                <Link href="/businesses/liwa-date-farm" className="mt-4 inline-flex rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-white hover:bg-forest-800">
                  {t("passport.tryDemo")}
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* B — Simulated */}
        <section>
          <SectionHeading eyebrow={t("impact.b.eyebrow")} title={t("impact.b.title")} subtitle={t("impact.b.sub")} action={<DataBadge kind="simulated" />} />

          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-gold-400/40 bg-gold-300/15 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{t("impact.b.concBefore")}</p>
              <p className="font-display mt-2 text-5xl font-semibold text-forest-800">{topBase}%</p>
              <p className="mt-1 text-xs text-stone-600">{t("impact.b.concNote")}</p>
            </div>
            <div className="rounded-3xl border border-gold-400/40 bg-gold-300/15 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{t("impact.b.concAfter")}</p>
              <p className="font-display mt-2 text-5xl font-semibold text-forest-800">{topScen}%</p>
              <p className="mt-1 text-xs text-stone-600">{t("impact.b.concNote")}</p>
            </div>
            <div className="rounded-3xl bg-forest-800 p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("impact.b.shift")}</p>
              <p className="font-display mt-2 text-5xl font-semibold">+{topBase - topScen}<span className="text-2xl"> pts</span></p>
              <p className="mt-1 text-xs text-sand-200">{t("impact.b.shiftNote")}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
            <div className="rounded-3xl border border-sand-200 bg-white p-6">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-forest-800">{t("impact.b.chart1")}</h3>
                <DataBadge kind="simulated" />
              </div>
              <p className="mb-4 text-sm text-stone-600">{t("impact.b.chart1Sub")}</p>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sim} margin={{ top: 8, right: 8, left: -16, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ebdcbd" />
                    <XAxis dataKey="name" interval={0} angle={-25} textAnchor="end" tick={{ fontSize: 11 }} height={60} />
                    <YAxis unit="%" tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Legend verticalAlign="top" />
                    <Bar dataKey="baseline" name={t("impact.series.baseline")} fill="#c9a971" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="scenario" name={t("impact.series.scenario")} fill="#123a2d" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="rounded-3xl border border-sand-200 bg-white p-6">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-forest-800">{t("impact.b.chart2")}</h3>
                <DataBadge kind="simulated" />
              </div>
              <p className="mb-2 text-sm text-stone-600">{t("impact.b.chart2Sub")}</p>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={105} paddingAngle={2}>
                      {pie.map((p, i) => (
                        <Cell key={i} fill={p.fill} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-6">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-forest-800">{t("impact.b.chart3")}</h3>
              <DataBadge kind="simulated" />
            </div>
            <p className="mb-4 text-sm text-stone-600">{t("impact.b.chart3Sub")}</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={simWeekly()} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ebdcbd" />
                  <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend verticalAlign="top" />
                  <Area type="monotone" dataKey="inland" stackId="1" name={t("impact.series.inland")} stroke="#123a2d" fill="#123a2d" fillOpacity={0.85} />
                  <Area type="monotone" dataKey="coast" stackId="1" name={t("impact.series.coast")} stroke="#cfa84f" fill="#cfa84f" fillOpacity={0.85} />
                  <Area type="monotone" dataKey="islands" stackId="1" name={t("impact.series.islands")} stroke="#2f7f63" fill="#7fb298" fillOpacity={0.85} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="mt-4 rounded-2xl bg-gold-300/20 p-4 text-sm font-medium text-forest-800">◈ {t("impact.b.disclaimer")}</p>
        </section>

        {/* C — Verifiability */}
        <section>
          <SectionHeading eyebrow={t("impact.c.eyebrow")} title={t("impact.c.title")} subtitle={t("impact.c.sub")} action={<DataBadge kind="pending" />} />
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-3xl border border-sand-200 bg-white p-6">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-forest-700 text-sm font-bold text-gold-300">{n}</span>
                <h3 className="font-display mt-3 text-lg font-semibold text-forest-800">{t(`impact.c.t${n}`)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{t(`impact.c.d${n}`)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
