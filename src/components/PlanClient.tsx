"use client";

import { useI18n } from "@/lib/i18n";
import Recommender from "./Recommender";

export default function PlanClient() {
  const { t } = useI18n();
  return (
    <div>
      <section className="pattern-geo bg-forest-800 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">{t("nav.plan")}</p>
          <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold md:text-5xl">{t("plan.title")}</h1>
          <p className="mt-3 max-w-2xl text-sand-200">{t("plan.sub")}</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <Recommender limit={6} />
      </div>
    </div>
  );
}
