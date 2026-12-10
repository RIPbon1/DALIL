"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import type { Business } from "@/data/types";
import { Btn } from "./ui";

export default function QRCard({ b }: { b: Business }) {
  const { t, tr } = useI18n();
  const { has } = usePassport();
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const url = `${origin}/checkin/${b.code}`;
  const stamped = has("business", b.id);

  return (
    <div className="overflow-hidden rounded-3xl border border-gold-400/40 bg-white shadow-xl">
      <div className="bg-forest-800 px-5 py-3 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{t("qr.title")}</p>
      </div>
      <div className="flex flex-col items-center p-6">
        <div className="rounded-2xl border-2 border-dashed border-gold-400 bg-white p-3">
          {origin ? (
            <QRCodeSVG value={url} size={190} level="M" fgColor="#123a2d" bgColor="#ffffff" marginSize={1} />
          ) : (
            <div className="h-[190px] w-[190px] animate-pulse rounded-xl bg-sand-100" />
          )}
        </div>
        <p className="mt-3 text-sm font-bold text-forest-800">{tr(b.name)}</p>
        <p className="mt-0.5 rounded-full bg-sand-100 px-3 py-1 font-mono text-xs font-semibold text-stone-600">
          {b.code}
        </p>
        <p className="mt-3 text-center text-xs leading-relaxed text-stone-500">{t("qr.hint")}</p>

        <div className="no-print mt-5 flex w-full flex-col gap-2">
          <Link
            href={`/checkin/${b.code}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-5 py-3 text-sm font-bold text-forest-900 transition hover:brightness-110"
          >
            📱 {stamped ? t("qr.scanAgain") : t("qr.simulate")}
          </Link>
          <Btn variant="ghost" onClick={() => window.print()}>
            🖨️ {t("qr.print")}
          </Btn>
        </div>
      </div>
      <div className="border-t border-sand-200 bg-sand-50 px-5 py-3 text-center text-[11px] leading-relaxed text-stone-500">
        {t("qr.vendorNote")}
      </div>
    </div>
  );
}
