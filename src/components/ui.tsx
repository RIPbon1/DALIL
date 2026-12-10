"use client";

import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";
import type { BusinessType, Category } from "@/data/types";

export const CAT_ICON: Record<Category, string> = {
  mustVisit: "📍",
  mustTry: "🍯",
  mustExperience: "🐪",
  hiddenGems: "💎",
};

export const CAT_COLOR: Record<Category, string> = {
  mustVisit: "bg-forest-700 text-white",
  mustTry: "bg-gold-500 text-white",
  mustExperience: "bg-sand-400 text-forest-900",
  hiddenGems: "bg-forest-500 text-white",
};

export const TYPE_ICON: Record<BusinessType, string> = {
  farm: "🌴",
  honey: "🍯",
  food: "🍽️",
  crafts: "🧵",
  shop: "🏪",
  experience: "⛺",
};

export const directionsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0c37a" />
          <stop offset="1" stopColor="#b8913f" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="#123a2d" />
      <g transform="translate(24 24)" fill="none" stroke="url(#lg)" strokeWidth="1.8">
        <rect x="-11" y="-11" width="22" height="22" />
        <rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" />
      </g>
      <circle cx="24" cy="24" r="3.2" fill="url(#lg)" />
    </svg>
  );
}

export function SampleBadge({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-gold-400/60 bg-gold-300/25 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gold-600 ${className}`}
      title={t("badge.sampleHint")}
    >
      <span aria-hidden>◈</span>
      {t("badge.sample")}
    </span>
  );
}

export function DataBadge({ kind }: { kind: "live" | "simulated" | "verified" | "pending" }) {
  const { t } = useI18n();
  const styles = {
    live: "bg-forest-100 text-forest-700 border-forest-300",
    simulated: "bg-gold-300/30 text-gold-600 border-gold-400/60",
    verified: "bg-forest-700 text-white border-forest-700",
    pending: "bg-stone-100 text-stone-600 border-stone-300",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${styles[kind]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          kind === "live" ? "bg-forest-500" : kind === "simulated" ? "bg-gold-500" : kind === "verified" ? "bg-gold-300" : "bg-stone-400"
        }`}
      />
      {t(`data.${kind}`)}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center,
  light,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className={`mb-8 flex flex-wrap items-end justify-between gap-4 ${center ? "justify-center text-center" : ""}`}>
      <div className={center ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <p className={`mb-2 text-xs font-bold uppercase tracking-[0.2em] ${light ? "text-gold-300" : "text-gold-600"}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`font-display text-3xl font-semibold leading-tight md:text-4xl ${light ? "text-white" : "text-forest-800"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-3 text-base leading-relaxed ${light ? "text-sand-200" : "text-stone-600"}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({
  value,
  className = "",
  tall,
}: {
  value: number;
  className?: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-forest-900/10 ${tall ? "h-4" : "h-2.5"} ${className}`}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 transition-[width] duration-1000 ease-out"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function Stamp({
  label,
  active,
  icon,
}: {
  label: string;
  active: boolean;
  icon: string;
}) {
  return (
    <div
      className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-dashed p-2 text-center transition ${
        active
          ? "animate-pop -rotate-3 border-gold-500 bg-gold-300/20 text-forest-800"
          : "border-forest-900/15 bg-white/50 text-stone-400"
      }`}
    >
      <span className={`text-2xl ${active ? "" : "opacity-30 grayscale"}`}>{icon}</span>
      <span className="mt-1 line-clamp-2 text-[11px] font-semibold leading-tight">{label}</span>
      {active && (
        <span className="absolute -end-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-forest-700 text-[10px] text-white">
          ✓
        </span>
      )}
    </div>
  );
}

export function Btn({
  children,
  variant = "primary",
  className = "",
  ...rest
}: {
  children: ReactNode;
  variant?: "primary" | "gold" | "ghost" | "light";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const v = {
    primary: "bg-forest-700 text-white hover:bg-forest-800",
    gold: "bg-gradient-to-r from-gold-400 to-gold-500 text-forest-900 hover:brightness-110",
    ghost: "border border-forest-700/30 text-forest-800 hover:bg-forest-700/5",
    light: "bg-white/90 text-forest-800 hover:bg-white",
  }[variant];
  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-[0.98] disabled:opacity-50 ${v} ${className}`}
    >
      {children}
    </button>
  );
}
