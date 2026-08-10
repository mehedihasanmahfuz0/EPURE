"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { useBrands, useCategories } from "@/hooks/use-data";
import { Check, Plus, Minus, SlidersHorizontal } from "@/components/icons/icons";
import { useState } from "react";

export interface FilterState {
  category: string;
  brands: string[];
  colors: string[];
  sizes: string[];
  minPrice: number;
  maxPrice: number;
  availability: string;
  minRating: number;
  onSaleOnly: boolean;
}

export const DEFAULT_FILTERS: FilterState = {
  category: "",
  brands: [],
  colors: [],
  sizes: [],
  minPrice: 0,
  maxPrice: 700,
  availability: "all",
  minRating: 0,
  onSaleOnly: false,
};

const COLOR_OPTIONS = [
  { hex: "#1f1d1a", label: "Black" },
  { hex: "#f4f4f4", label: "White" },
  { hex: "#d9cfc0", label: "Beige" },
  { hex: "#3d5b8a", label: "Blue" },
  { hex: "#8c5a3c", label: "Brown" },
  { hex: "#b34a41", label: "Red" },
  { hex: "#59652e", label: "Olive" },
];

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "40", "42", "44"];

const PRICE_OPTIONS = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 – $200", min: 100, max: 200 },
  { label: "$200 – $350", min: 200, max: 350 },
  { label: "$350 – $500", min: 350, max: 500 },
  { label: "Over $500", min: 500, max: 700 },
];

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  activeCount: number;
  mobile?: boolean;
  onApply?: () => void;
}

function FilterGroup({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border py-4">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-sm font-semibold text-ink"
      >
        {title}
        {open ? <Minus className="h-4 w-4 text-ink-muted" /> : <Plus className="h-4 w-4 text-ink-muted" />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

export function FilterSidebar({ filters, onChange, onClear, activeCount, mobile = false }: FilterSidebarProps) {
  const { data: brands } = useBrands();
  const { data: categories } = useCategories();
  const [local, setLocal] = useState(filters);

  const sync = (next: FilterState) => {
    setLocal(next);
    onChange(next);
  };

  const toggle = (key: "brands" | "colors" | "sizes", value: string) => {
    const list = local[key];
    const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
    sync({ ...local, [key]: next });
  };

  const content = (
    <div className="space-y-1">
      <div className="flex items-center justify-between px-1 pb-2">
        <span className="flex items-center gap-2 text-sm font-semibold text-ink">
          <SlidersHorizontal className="h-4 w-4" /> Filters
          {activeCount > 0 && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-fg">
              {activeCount}
            </span>
          )}
        </span>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => sync({ ...DEFAULT_FILTERS })}
            className="text-xs text-accent hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <FilterGroup title="Category">
        <ul className="space-y-1">
          <li>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted hover:text-ink">
              <input
                type="radio"
                name="category-filter"
                checked={local.category === ""}
                onChange={() => sync({ ...local, category: "" })}
                className="accent-accent"
              />
              All categories
            </label>
          </li>
          {categories?.slice(0, 8).map((category) => (
            <li key={category.id}>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted hover:text-ink">
                <input
                  type="radio"
                  name="category-filter"
                  checked={local.category === category.id}
                  onChange={() => sync({ ...local, category: category.id })}
                  className="accent-accent"
                />
                {category.name}
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Price">
        <div className="space-y-1.5">
          {PRICE_OPTIONS.map((option) => (
            <label
              key={option.label}
              className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted hover:text-ink"
            >
              <input
                type="radio"
                name="price-filter"
                checked={local.minPrice === option.min && local.maxPrice === option.max}
                onChange={() => sync({ ...local, minPrice: option.min, maxPrice: option.max })}
                className="accent-accent"
              />
              {option.label}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Brand">
        <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
          {brands?.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted hover:text-ink">
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-sm border transition-colors",
                  local.brands.includes(brand) ? "border-accent bg-accent" : "border-border-strong"
                )}
              >
                {local.brands.includes(brand) && <Check className="h-3 w-3 text-accent-fg" strokeWidth={3} />}
              </span>
              <input
                type="checkbox"
                className="sr-only"
                checked={local.brands.includes(brand)}
                onChange={() => toggle("brands", brand)}
              />
              {brand}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={local.sizes.includes(size)}
              onClick={() => toggle("sizes", size)}
              className={cn(
                "inline-flex h-8 min-w-9 items-center justify-center rounded-md border px-2 text-xs font-medium transition-colors",
                local.sizes.includes(size)
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border text-ink-muted hover:border-accent hover:text-accent"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Colour">
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map((color) => (
            <button
              key={color.hex}
              type="button"
              aria-label={color.label}
              aria-pressed={local.colors.includes(color.hex)}
              onClick={() => toggle("colors", color.hex)}
              className={cn(
                "h-8 w-8 rounded-full border transition-transform hover:scale-110",
                local.colors.includes(color.hex) ? "border-accent ring-2 ring-accent/30" : "border-border-strong"
              )}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <div className="space-y-1.5">
          {[
            { value: "all", label: "All items" },
            { value: "in_stock", label: "In stock" },
            { value: "pre_order", label: "Pre-order" },
            { value: "out_of_stock", label: "Sold out" },
          ].map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted hover:text-ink">
              <input
                type="radio"
                name="availability-filter"
                checked={local.availability === option.value}
                onChange={() => sync({ ...local, availability: option.value })}
                className="accent-accent"
              />
              {option.label}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Rating">
        <div className="space-y-1.5">
          {[4, 3, 2].map((rating) => (
            <label key={rating} className="flex cursor-pointer items-center gap-2 text-sm text-ink-muted hover:text-ink">
              <input
                type="radio"
                name="rating-filter"
                checked={local.minRating === rating}
                onChange={() => sync({ ...local, minRating: rating })}
                className="accent-accent"
              />
              {rating}+ stars
            </label>
          ))}
        </div>
      </FilterGroup>

      <label className="flex cursor-pointer items-center justify-between py-4 text-sm font-medium text-ink">
        On sale only
        <button
          type="button"
          role="switch"
          aria-checked={local.onSaleOnly}
          onClick={() => sync({ ...local, onSaleOnly: !local.onSaleOnly })}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors",
            local.onSaleOnly ? "bg-accent" : "bg-muted"
          )}
        >
          <motion.span
            animate={{ x: local.onSaleOnly ? 22 : 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm"
          />
        </button>
      </label>

      {onClear && typeof onClear === "function" && (
        <button
          type="button"
          onClick={onClear}
          className="mt-2 w-full rounded-md border border-border py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-error hover:text-error"
        >
          Reset all filters
        </button>
      )}
    </div>
  );

  if (mobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-border bg-surface p-4"
      >
        {content}
      </motion.div>
    );
  }

  return <div className="rounded-lg border border-border bg-surface p-4 lg:sticky lg:top-28">{content}</div>;
}