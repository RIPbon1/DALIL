"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { usePassport, type CheckInResult } from "@/lib/passport";
import { getBusinessByCode } from "@/data/businesses";
import { getDestination } from "@/data/destinations";
import { recommend } from "@/data/logic";
import { ProgressBar, SampleBadge, TYPE_ICON } from "./ui";

/* eslint-disable @next/next/no-img-element */

export default function CheckInFlow({ code }: { code: string }) {
  const { t, tr } = useI18n();
  const { checkIn, stats, entries, ready, has } = usePassport();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [result, setResult] = useState<CheckInResult | null>(null);
  const b = getBusinessByCode(code);
  const d = b ? getDestination(b.destination) : null;

  const next = useMemo(() => {
    const [first] = recommend({
      interests: [],
      time: "full",
      categories: [],
      location: null,
      entries,
    }).filter((r) => r.destination.slug !== b?.destination);
    return first?.destination;
  }, [entries, b]);

  if (!b || !d) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="text-5xl">🔍</p>
        <h1 className="font-display mt-4 text-3xl font-semibold text-forest-800">{t("checkin.unknown")}</h1>
        <p className="mt-2 text-stone-600">{t("checkin.unknownSub")}</p>
        <Link href="/businesses" className="mt-6 inline-flex rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-white">
          {t("nav.businesses")}
        </Link>
      </div>
    );
  }

  const confirm = async () => {
    setState("busy");
    const r = await checkIn(b.code);
    setResult(r);
    setState("done");
  };

  const alreadyBefore = ready && has("business", b.id) && state !== "done";

  return (
    <div className="pattern-geo min-h-[80vh] bg-forest-900 px-4 py-10">
      <div className="mx-auto max-w-md">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-gold-300">
          DALIL · {t("checkin.title")}
        </p>

        <div className="animate-fade-up overflow-hidden rounded-[2rem] bg-sand-50 shadow-2xl">
          {state !== "done" ? (
            <>
              <div className="relative h-44">
                <img src={b.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 to-transparent" />
                <div className="absolute bottom-3 start-4 end-4 text-white">
                  <SampleBadge />
                  <h1 className="font-display mt-1 text-2xl font-semibold">{tr(b.name)}</h1>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold text-gold-600">
                  {TYPE_ICON[b.type]} {t(`btype.${b.type}`)} · 📍 {tr(d.name)}
                </p>
                <p className="mt-3 text-stone-700">{t("checkin.prompt")}</p>
                <ul className="mt-4 space-y-2 text-sm text-stone-600">
                  <li className="flex gap-2"><span className="text-gold-600">✦</span>{t("checkin.gain1")}</li>
                  <li className="flex gap-2"><span className="text-gold-600">✦</span>{t("checkin.gain2")}</li>
                </ul>
                {alreadyBefore && (
                  <p className="mt-4 rounded-xl bg-gold-300/30 px-3 py-2 text-xs font-semibold text-forest-800">
                    ✓ {t("checkin.alreadyHint")}
                  </p>
                )}
                <button
                  onClick={confirm}
                  disabled={state === "busy"}
                  className="mt-6 w-full rounded-full bg-gradient-to-r from-gold-400 to-gold-500 py-4 text-base font-bold text-forest-900 shadow-lg transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
                >
                  {state === "busy" ? "…" : `✓ ${t("checkin.confirm")}`}
                </button>
                <p className="mt-3 text-center text-[11px] text-stone-500">{t("checkin.demoNote")}</p>
              </div>
            </>
          ) : (
            <div className="p-6 text-center">
              {result?.ok ? (
                <>
                  <div className="animate-pop mx-auto grid h-32 w-32 -rotate-6 place-items-center rounded-full border-4 border-dashed border-gold-500 bg-gold-300/25">
                    <div className="text-center">
                      <p className="text-4xl">{TYPE_ICON[b.type]}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gold-600">DALIL</p>
                    </div>
                  </div>
                  <h2 className="font-display mt-5 text-3xl font-semibold text-forest-800">
                    {result.already ? t("checkin.already") : t("checkin.success")}
                  </h2>
                  <p className="mt-1 text-stone-600">{tr(b.name)}</p>
                  {(result.awarded ?? 0) > 0 && (
                    <p className="mt-3 inline-block rounded-full bg-forest-700 px-4 py-1.5 text-sm font-bold text-gold-300">
                      +{result.awarded} {t("common.points")}
                    </p>
                  )}

                  <div className="mt-5 space-y-2 rounded-2xl bg-white p-4 text-start text-sm">
                    <p className="flex items-center gap-2"><span className="text-forest-600">✓</span>{t("checkin.rec.biz", { name: tr(b.name) })}</p>
                    <p className="flex items-center gap-2"><span className="text-forest-600">✓</span>{t("checkin.rec.dest", { name: tr(d.name) })}</p>
                    <div className="pt-2">
                      <div className="mb-1 flex justify-between text-xs font-semibold text-forest-800">
                        <span>{t("passport.explored")}</span>
                        <span>{stats.pct}%</span>
                      </div>
                      <ProgressBar value={stats.pct} />
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border-2 border-dashed border-gold-400 bg-gold-300/20 p-4 text-sm font-semibold text-forest-800">
                    🖋️ {t("checkin.stampReminder")}
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <Link href="/passport" className="rounded-full bg-forest-700 py-3 text-sm font-bold text-white hover:bg-forest-800">
                      🛂 {t("checkin.viewPassport")}
                    </Link>
                    {next && (
                      <Link href={`/explore/${next.slug}`} className="rounded-full border border-forest-700/30 py-3 text-sm font-bold text-forest-800 hover:bg-forest-50">
                        {t("checkin.next", { name: tr(next.name) })} →
                      </Link>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-4xl">⚠️</p>
                  <p className="mt-3 text-stone-700">{t("checkin.error")}</p>
                  <button onClick={() => setState("idle")} className="mt-4 rounded-full bg-forest-700 px-6 py-3 text-sm font-bold text-white">
                    {t("common.retry")}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
