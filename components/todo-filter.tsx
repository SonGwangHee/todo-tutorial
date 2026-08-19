"use client";

import { TODO_FILTERS, type TodoFilter } from "@/lib/types";
import { SegmentedGroup } from "@/components/segmented-group";
import { useLanguage } from "@/components/language-provider";

interface TodoFilterProps {
  value: TodoFilter;
  onChange: (filter: TodoFilter) => void;
}

export function TodoFilter({ value, onChange }: TodoFilterProps) {
  const { t } = useLanguage();
  const options = TODO_FILTERS.map((item) => ({
    value: item.value,
    label: t(`filter.${item.value}`),
  }));

  return (
    <SegmentedGroup
      value={value}
      onChange={onChange}
      options={options}
      ariaLabel={t("todoFilter.label")}
    />
  );
}
