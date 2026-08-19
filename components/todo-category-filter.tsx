"use client";

import { CATEGORY_FILTERS, type CategoryFilter } from "@/lib/types";
import { SegmentedGroup } from "@/components/segmented-group";
import { useLanguage } from "@/components/language-provider";

interface TodoCategoryFilterProps {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
}

export function TodoCategoryFilter({
  value,
  onChange,
}: TodoCategoryFilterProps) {
  const { t } = useLanguage();
  const options = CATEGORY_FILTERS.map((item) => ({
    value: item.value,
    label: item.value === "all" ? t("filter.all") : t(`category.${item.value}`),
  }));

  return (
    <SegmentedGroup
      value={value}
      onChange={onChange}
      options={options}
      ariaLabel={t("todoCategoryFilter.label")}
    />
  );
}
