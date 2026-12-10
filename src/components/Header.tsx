"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { usePassport } from "@/lib/passport";
import { LogoMark } from "./ui";
import SearchOverlay from "./SearchOverlay";

const links = [
  { href: "/", key: "nav.home", match: (p: string) => p === "/" },
  { href: "/explore", key: "nav.explore", match: (p: string) => p.startsWith("/explore") || p.startsWith("/plan") },
  { href: "/businesses", key: "nav.businesses", match: (p: string) => p.startsWith("/businesses") || p.startsWith("/checkin") },
  { href: "/passport", key: "nav.passport", match: (p: string) => p.startsWith("/passport") },
  { href: "/about", key: "nav.about", match: (p: string) => p.startsWith("/about") || p.startsWith("/impact") },
];

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const { stats } = usePassport();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-[1500] border-b border-sand-200/80 bg-sand-50/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="DALIL home">
            <LogoMark />
            <span className="leading-none">
              <span className="font-display block text-xl font-bold tracking-wide text-forest-800">DALIL</span>
              <span className="block text-[11px] font-semibold text-gold-600">دليل · {t("brand.tag")}</span>
            </span>
          </Link>

          <nav className="ms-6 hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = l.match(pathname);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active ? "bg-forest-700 text-white" : "text-forest-800 hover:bg-forest-700/10"
                  }`}
                >
                  {t(l.key)}
                </Link>
              );
            })}
          </nav>

          <div className="ms-auto flex items-center gap-2">
            <button
              onClick={() => setOpen(true)}
              className="hidden items-center gap-3 rounded-full border border-forest-700/20 bg-white px-4 py-2 text-sm text-stone-500 shadow-sm transition hover:border-gold-500 md:flex md:w-64 xl:w-80"
              aria-label={t("search.title")}
            >
              <span aria-hidden>🔎</span>
              <span className="flex-1 truncate text-start">{t("search.placeholder")}</span>
              <kbd className="rounded-md bg-sand-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-500">⌘K</kbd>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-forest-700/20 bg-white md:hidden"
              aria-label={t("search.title")}
            >
              🔎
            </button>
            <Link
              href="/passport"
              className="hidden items-center gap-1.5 rounded-full bg-gold-300/30 px-3 py-2 text-sm font-bold text-gold-600 sm:flex"
              title={t("nav.passport")}
            >
              <span aria-hidden>✦</span>
              {stats.points}
            </Link>
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="rounded-full border border-forest-700/20 bg-white px-3.5 py-2 text-sm font-bold text-forest-800 transition hover:bg-forest-50"
              aria-label="Switch language"
            >
              {lang === "en" ? "العربية" : "English"}
            </button>
            <button
              onClick={() => setMenu((m) => !m)}
              className="grid h-10 w-10 place-items-center rounded-full bg-forest-700 text-white lg:hidden"
              aria-label="Menu"
              aria-expanded={menu}
            >
              {menu ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menu && (
          <nav className="animate-fade-up border-t border-sand-200 bg-sand-50 px-4 pb-4 pt-2 lg:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-2xl px-4 py-3 text-base font-semibold ${
                  l.match(pathname) ? "bg-forest-700 text-white" : "text-forest-800"
                }`}
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <SearchOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
