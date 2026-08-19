"use client";

import { AuroraText } from "@/components/ui/aurora-text";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";

export function AppHeader() {
  const { t } = useLanguage();

  return (
    <div className="flex items-start justify-between gap-2">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          ✨ <AuroraText>{t("app.title")}</AuroraText>
        </h1>
        <p className="font-mono text-xs text-muted-foreground">
          {t("app.darkModeHintBefore")}
          <kbd>d</kbd>
          {t("app.darkModeHintAfter")}
        </p>
      </div>
      <LanguageToggle />
    </div>
  );
}
