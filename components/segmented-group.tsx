"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SegmentedGroupProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: string }[];
  ariaLabel: string;
  className?: string;
}

export function SegmentedGroup<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
  className,
}: SegmentedGroupProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-border bg-muted/40 p-0.5",
        className
      )}
    >
      {options.map((item) => {
        const selected = item.value === value;
        return (
          <Button
            key={item.value}
            type="button"
            size="sm"
            variant={selected ? "default" : "ghost"}
            role="radio"
            aria-checked={selected}
            className={cn("rounded-sm", !selected && "text-muted-foreground")}
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </Button>
        );
      })}
    </div>
  );
}
