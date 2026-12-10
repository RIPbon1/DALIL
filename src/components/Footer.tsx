"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { LogoMark } from "./ui";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="pattern-geo mt-24 bg-forest-900 text-sand-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <LogoMark size={42} />
            <div>
              <p className="font-display text-2xl font-bold text-white">DALIL · دليل</p>
              <p className="text-sm text-gold-300">{t("brand.tag")}</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-sand-300">{t("footer.about")}</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold-300">{t("footer.explore")}</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/explore" className="hover:text-white">{t("nav.explore")}</Link></li>
            <li><Link href="/plan" className="hover:text-white">{t("nav.plan")}</Link></li>
            <li><Link href="/businesses" className="hover:text-white">{t("nav.businesses")}</Link></li>
            <li><Link href="/passport" className="hover:text-white">{t("nav.passport")}</Link></li>
            <li><Link href="/impact" className="hover:text-white">{t("nav.impact")}</Link></li>
            <li><Link href="/about" className="hover:text-white">{t("nav.about")}</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold-300">{t("footer.data")}</p>
          <ul className="space-y-2 text-sm text-sand-300">
            <li>◈ {t("footer.sample")}</li>
            <li>📷 {t("footer.photos")}</li>
            <li>🗺️ {t("footer.map")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-sand-300">
        {t("footer.hack")}
      </div>
    </footer>
  );
}
