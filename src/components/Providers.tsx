"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "@/lib/i18n";
import { PassportProvider } from "@/lib/passport";
import type { Lang } from "@/data/types";

export default function Providers({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: ReactNode;
}) {
  return (
    <I18nProvider initialLang={initialLang}>
      <PassportProvider>{children}</PassportProvider>
    </I18nProvider>
  );
}
