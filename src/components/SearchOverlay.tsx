"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { buildSearchIndex } from "@/data/logic";

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, tr } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const index = useMemo(() => buildSearchIndex(), []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    return index
      .filter((h) => tokens.every((tk) => h.haystack.includes(tk)))
      .sort((a, b) => {
        const order = { destination: 0, business: 1, item: 2 } as const;
        return order[a.type] - order[b.type];
      })
      .slice(0, 9);
  }, [q, index]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();
    setQ("");
    router.push(href);
  };

  const suggestions = ["dates", "camel", "honey", "fish", "Liwa", "camp"];

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-start justify-center bg-forest-900/60 p-4 pt-[10vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t("search.title")}
    >
      <div
        className="w-full max-w-2xl animate-fade-up overflow-hidden rounded-3xl bg-sand-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-sand-200 px-5 py-4">
          <span className="text-xl" aria-hidden>🔎</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "Enter" && results[0]) go(results[0].href);
            }}
            placeholder={t("search.placeholder")}
            className="w-full bg-transparent text-lg outline-none placeholder:text-stone-400"
          />
          <button onClick={onClose} className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-stone-600">
            Esc
          </button>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {!q && (
            <div className="p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold-600">{t("search.try")}</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQ(s)}
                    className="rounded-full border border-forest-700/20 bg-white px-4 py-1.5 text-sm font-medium text-forest-800 hover:bg-forest-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {q && results.length === 0 && (
            <p className="p-6 text-center text-stone-500">{t("search.none")}</p>
          )}
          {results.map((r, i) => (
            <button
              key={r.href + i}
              onClick={() => go(r.href)}
              className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-start hover:bg-sand-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.image} alt="" className="h-12 w-12 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-forest-800">{tr(r.title)}</p>
                <p className="truncate text-sm text-stone-500">{tr(r.sub)}</p>
              </div>
              <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-700">
                {t(`search.type.${r.type}`)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
