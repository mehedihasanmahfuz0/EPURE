"use client";

import type { SortOption } from "@/types";
import { cn } from "@/utils/cn";

interface SortToolbarProps {
  total: number;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  onToggleFilters: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "popular", label: "Most Popular" },
];

export function SortToolbar({ total, sort, onSortChange, onToggleFilters }: SortToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3">
      <button
        type="button"
        onClick={onToggleFilters}
        className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-accent lg:hidden"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6h16" />
          <path d="M7 12h10" />
          <path d="M10 18h4" />
        </svg>
        Filters
      </button>

      <p className="text-sm text-ink-muted">
        <span className="font-semibold text-ink">{total}</span> products
      </p>

      <label className="flex items-center gap-2 text-sm text-ink-muted">
        <span className="hidden sm:inline">Sort by</span>
        <select
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
          className={cn(
            "rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-ink",
            "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          )}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}