"use client";

import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/language-provider";

interface TodoSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function TodoSearch({ value, onChange }: TodoSearchProps) {
  const { t } = useLanguage();

  return (
    <Input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={t("todoSearch.placeholder")}
      aria-label={t("todoSearch.label")}
    />
  );
}
