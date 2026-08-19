"use client";

import { SORT_OPTIONS, type SortBy } from "@/lib/types";
import { SegmentedGroup } from "@/components/segmented-group";
import { useLanguage } from "@/components/language-provider";

interface TodoSortProps {
  value: SortBy;
  onChange: (value: SortBy) => void;
}

export function TodoSort({ value, onChange }: TodoSortProps) {
  const { t } = useLanguage();
  const options = SORT_OPTIONS.map((item) => ({
    value: item.value,
    label: t(`sort.${item.value}`),
  }));

  return (
    <SegmentedGroup
      value={value}
      onChange={onChange}
      options={options}
      ariaLabel={t("todoSort.label")}
    />
  );
}
