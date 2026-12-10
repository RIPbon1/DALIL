"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import { destinations } from "@/data/destinations";
import { businesses, getBusiness } from "@/data/businesses";
import { allExperiences, getExperience } from "@/data/logic";
import type { Achievement } from "@/data/logic";
import Recommender from "./Recommender";
import { ProgressBar, SectionHeading, Stamp, TYPE_ICON } from "./ui";

/* eslint-disable @next/next/no-img-element */

export function ProgressRing({ value, size = 150 }: { value: number; size?: number }) {
  const r = (size - 16) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.15)" strokeWidth="10" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ringg)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * value) / 100}
          style={{ transition: "stroke-dashoffset 1.2s ease" }}
        />
        <defs>
          <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e0c37a" />
            <stop offset="1" stopColor="#b8913f" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-4xl font-bold text-white">{value}%</p>
        </div>
      </div>
    </div>
  );
}

export function levelOf(points: number) {
  if (points >= 800) return 3;
  if (points >= 400) return 2;
  if (points >= 100) return 1;
  return 0;
}

function Badge({ a }: { a: Achievement }) {
  const { t } = useI18n();
  return (
    <div
      className={`rounded-3xl border p-5 transition ${
        a.unlocked ? "border-gold-400 bg-gradient-to-br from-gold-300/30 to-white shadow-md" : "border-sand-200 bg-white"
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 text-3xl ${
            a.unlocked
              ? "animate-pop border-gold-400 bg-forest-800"
              : "border-stone-200 bg-stone-100 grayscale"
          }`}
        >
          <span className={a.unlocked ? "" : "opacity-40"}>{a.icon}</span>
        </div>
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold leading-tight text-forest-800">{t(`ach.${a.id}`)}</p>
          <p className="text-xs leading-snug text-stone-600">{t(`ach.${a.id}.desc`)}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <ProgressBar value={(a.current / a.target) * 100} />
        <span className="text-xs font-bold text-forest-800">
          {a.current}/{a.target}
        </span>
      </div>
      {a.unlocked && <p className="mt-2 text-xs font-bold text-gold-600">✓ {t("passport.unlocked")}</p>}
    </div>
  );
}

export default function PassportView() {
  const { t, tr } = useI18n();
  const { stats, achievements, entries, guestId, synced, ready, reset } = usePassport();
  const level = levelOf(stats.points);
  const unlocked = achievements.filter((a) => a.unlocked).length;
  const milestones = [25, 50, 75, 100];
  const empty = ready && entries.length === 0;

  return (
    <div>
      {/* Cover */}
      <section className="pattern-geo relative overflow-hidden bg-forest-800 py-12 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 md:px-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-300">{t("passport.eyebrow")}</p>
            <h1 className="font-display mt-2 text-4xl font-semibold md:text-6xl">
              {t("passport.title")} <span className="gold-text">·</span> <span className="gold-text">جواز الظفرة</span>
            </h1>
            <p className="mt-3 max-w-xl text-sand-200">{t("passport.sub")}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/10 px-3 py-1.5">🎖️ {t(`level.${level}`)}</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">✦ {stats.points} {t("common.points")}</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">
                {synced ? "☁️ " + t("passport.synced") : "💾 " + t("passport.local")}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">👤 {t("passport.guest")} · {guestId.slice(0, 6) || "…"}</span>
            </div>
          </div>
          <div className="flex items-center gap-6 rounded-3xl bg-white/5 p-6 backdrop-blur">
            <ProgressRing value={stats.pct} />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-300">{t("passport.explored")}</p>
              <p className="font-display text-2xl font-semibold">
                {stats.visited.size}/{stats.total} {t("passport.areas")}
              </p>
              <p className="text-sm text-sand-200">{t("passport.exploredNote")}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 md:px-6">
        {/* Overall bar + milestones */}
        <div className="rounded-3xl border border-sand-200 bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-xl font-semibold text-forest-800">{t("passport.progress")}</p>
            <p className="text-sm font-bold text-gold-600">{stats.pct}%</p>
          </div>
          <ProgressBar value={stats.pct} tall />
          <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs font-semibold">
            {milestones.map((m) => (
              <div
                key={m}
                className={`rounded-2xl px-2 py-2 ${stats.pct >= m ? "bg-gold-300/40 text-forest-900" : "bg-sand-100 text-stone-500"}`}
              >
                {stats.pct >= m ? "✓ " : ""}
                {m}%
              </div>
            ))}
          </div>
        </div>

        {empty && (
          <div className="rounded-3xl border-2 border-dashed border-gold-400 bg-gold-300/15 p-8 text-center">
            <p className="text-4xl">🛂</p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-forest-800">{t("passport.emptyTitle")}</h2>
            <p className="mx-auto mt-2 max-w-lg text-stone-600">{t("passport.emptySub")}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/explore" className="rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-white hover:bg-forest-800">
                {t("hero.cta")}
              </Link>
              <Link href="/businesses/liwa-date-farm" className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3 text-sm font-bold text-forest-900">
                📱 {t("passport.tryDemo")}
              </Link>
            </div>
          </div>
        )}

        {/* Stat tiles */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["🧭", t("passport.destinations"), `${stats.visited.size}/${destinations.length}`],
            ["🏪", t("passport.businesses"), `${stats.biz.length}/${businesses.length}`],
            ["🐪", t("passport.experiences"), `${stats.exps.length}/${allExperiences.length}`],
            ["✦", t("passport.points"), String(stats.points)],
          ].map(([icon, label, val]) => (
            <div key={label} className="rounded-3xl border border-sand-200 bg-white p-5">
              <p className="text-2xl">{icon}</p>
              <p className="font-display mt-2 text-3xl font-semibold text-forest-800">{val}</p>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-600">{label}</p>
            </div>
          ))}
        </div>

        {/* Destination stamps */}
        <div>
          <SectionHeading eyebrow={t("passport.stamps")} title={t("passport.destinations")} subtitle={t("passport.stampsSub")} />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
            {destinations.map((d) => (
              <Link key={d.slug} href={`/explore/${d.slug}`}>
                <Stamp label={tr(d.name)} active={stats.visited.has(d.slug)} icon="🏜️" />
              </Link>
            ))}
          </div>
        </div>

        {/* Businesses discovered */}
        <div>
          <SectionHeading eyebrow={t("passport.community")} title={t("passport.businesses")} subtitle={t("passport.bizSub")} />
          {stats.biz.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-stone-500">{t("passport.noBiz")}</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {stats.biz.map((id) => {
                const b = getBusiness(id);
                if (!b) return null;
                return (
                  <Link key={id} href={`/businesses/${id}`} className="flex items-center gap-3 rounded-2xl border border-gold-400/40 bg-white p-3 card-lift">
                    <img src={b.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-forest-800">{tr(b.name)}</p>
                      <p className="text-xs text-stone-500">{TYPE_ICON[b.type]} {t(`btype.${b.type}`)}</p>
                      <p className="text-[11px] font-semibold text-gold-600">🖋️ {t("passport.physicalStamp")}</p>
                    </div>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-forest-700 text-xs text-white">✓</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Experiences */}
        <div>
          <SectionHeading eyebrow={t("passport.culture")} title={t("passport.experiences")} />
          {stats.exps.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-stone-500">{t("passport.noExp")}</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {stats.exps.map((id) => {
                const e = getExperience(id);
                if (!e) return null;
                return (
                  <Link key={id} href={`/explore/${e.destination.slug}#mustExperience`} className="flex items-center gap-3 rounded-2xl border border-sand-200 bg-white p-4 card-lift">
                    <span className="text-2xl">🐪</span>
                    <div className="flex-1">
                      <p className="font-semibold text-forest-800">{tr(e.item.title)}</p>
                      <p className="text-xs text-stone-500">{tr(e.destination.name)}</p>
                    </div>
                    <span className="text-xs font-bold text-forest-700">✓</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Achievements */}
        <div>
          <SectionHeading
            eyebrow={t("passport.achievements")}
            title={t("passport.achTitle", { n: unlocked, total: achievements.length })}
            subtitle={t("passport.achSub")}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a) => (
              <Badge key={a.id} a={a} />
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <SectionHeading eyebrow={t("nav.plan")} title={t("passport.next")} subtitle={t("passport.nextSub")} />
          <Recommender limit={4} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-sand-100 p-5 text-sm text-stone-600">
          <p>{t("passport.guestNote")}</p>
          <button
            onClick={() => {
              if (confirm(t("passport.resetConfirm"))) reset();
            }}
            className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-700 hover:bg-stone-50"
          >
            ↺ {t("passport.reset")}
          </button>
        </div>
      </div>
    </div>
  );
}

export function PassportPreview() {
  const { t, tr } = useI18n();
  const { stats } = usePassport();
  return (
    <div className="pattern-geo overflow-hidden rounded-[2rem] bg-forest-800 p-6 text-white md:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr_auto]">
        <ProgressRing value={stats.pct} size={170} />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{t("passport.eyebrow")}</p>
          <h3 className="font-display mt-1 text-3xl font-semibold">{t("home.passportTitle")}</h3>
          <p className="mt-2 max-w-xl text-sand-200">{t("home.passportSub")}</p>
          <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-9">
            {destinations.map((d) => (
              <div
                key={d.slug}
                title={tr(d.name)}
                className={`grid aspect-square place-items-center rounded-xl border-2 border-dashed text-lg ${
                  stats.visited.has(d.slug) ? "-rotate-3 border-gold-400 bg-gold-400/20" : "border-white/20 opacity-50"
                }`}
              >
                {stats.visited.has(d.slug) ? "✓" : "·"}
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-sand-200">
            {stats.visited.size}/{stats.total} {t("passport.areas")} · {stats.biz.length} {t("passport.businesses").toLowerCase()} · {stats.points} {t("common.points")}
          </p>
        </div>
        <Link href="/passport" className="rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-7 py-3.5 text-center text-sm font-bold text-forest-900 hover:brightness-110">
          🛂 {t("home.openPassport")}
        </Link>
      </div>
    </div>
  );
}
