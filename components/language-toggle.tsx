"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="rounded-full"
      aria-label={t("app.languageToggleLabel")}
      onClick={() => setLocale(locale === "ko" ? "en" : "ko")}
    >
      {locale === "ko" ? "EN" : "한"}
    </Button>
  );
}
