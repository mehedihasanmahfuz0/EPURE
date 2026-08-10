"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useUiStore } from "@/stores/ui";
import { useSearch, usePopularSearches } from "@/hooks/use-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import type { Product } from "@/types";
import { History, Search, TrendingUp, X } from "@/components/icons/icons";

const RECENT_KEY = "epure-recent-searches";

type Option =
  | { kind: "suggestion"; id: string; term: string }
  | { kind: "product"; id: string; product: Product }
  | { kind: "all"; id: string; term: string };

export function SearchOverlay() {
  const isOpen = useUiStore((s) => s.searchOpen);
  const setOpen = useUiStore((s) => s.setSearchOpen);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recent, setRecent] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]");
    } catch {
      return [];
    }
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const { data: popular } = usePopularSearches();
  const { data, isFetching } = useSearch(debounced);

  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      try {
        setRecent(JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]"));
      } catch {
        setRecent([]);
      }
    } else {
      setQuery("");
      setDebounced("");
      setActiveIndex(-1);
    }
  }

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      setDebounced(query.trim());
      setActiveIndex(-1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [isOpen, query]);

  const options = useMemo<Option[]>(() => {
    if (!debounced) return [];
    const list: Option[] = (data?.suggestions ?? [])
      .slice(0, 6)
      .map((suggestion, index) => ({
        kind: "suggestion",
        id: `suggestion-${index}`,
        term: suggestion.term,
      }));
    (data?.products ?? [])
      .slice(0, 4)
      .forEach((product, index) => {
        list.push({
          kind: "product",
          id: `product-${index}`,
          product,
        });
      });
    if (list.length > 0) {
      list.push({ kind: "all", id: "results-all", term: debounced });
    }
    return list;
  }, [debounced, data]);

  const saveRecent = (term: string) => {
    const next = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(next);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  };

  const runSearch = (term: string) => {
    if (!term.trim()) return;
    saveRecent(term);
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  const activate = (option: Option) => {
    if (option.kind === "product") {
      saveRecent(option.product.name);
      setOpen(false);
      router.push(`/category/product/${option.product.slug}`);
    } else if (option.kind === "suggestion") {
      runSearch(option.term);
    } else {
      runSearch(option.term);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (options.length > 0 && activeIndex >= 0 && activeIndex < options.length) {
        activate(options[activeIndex]);
      } else if (debounced.trim()) {
        runSearch(debounced);
      }
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (options.length === 0) return;
      e.preventDefault();
      setActiveIndex((index) => {
        const delta = e.key === "ArrowDown" ? 1 : -1;
        return (index + delta + options.length) % options.length;
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <button
            type="button"
            aria-label="Close search"
            className="absolute inset-0 cursor-default bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative mx-auto mt-16 w-full max-w-2xl rounded-lg border border-border bg-surface p-4 shadow-modal sm:p-6"
          >
            <div className="flex items-center gap-3">
              <Search className="h-5 w-5 shrink-0 text-ink-muted" />
              <input
                ref={inputRef}
                role="combobox"
                aria-expanded={options.length > 0}
                aria-controls="search-results"
                aria-activedescendant={activeIndex >= 0 ? options[activeIndex]?.id : undefined}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search products, brands, categories…"
                aria-label="Search products"
                className="h-11 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-subtle"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-muted hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              {!debounced.trim() ? (
                <>
                  {recent.length > 0 && (
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                        <History className="h-3.5 w-3.5" /> Recent
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {recent.map((term) => (
                          <li key={term}>
                            <button
                              type="button"
                              onClick={() => runSearch(term)}
                              className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-accent hover:text-accent"
                            >
                              {term}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-5">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                      <TrendingUp className="h-3.5 w-3.5" /> Popular searches
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {popular?.map((term) => (
                        <li key={term}>
                          <button
                            type="button"
                            onClick={() => runSearch(term)}
                            className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-accent hover:text-accent"
                          >
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div aria-live="polite">
                  {isFetching && (
                    <p className="px-1 py-3 text-sm text-ink-muted">Searching…</p>
                  )}
                  {!isFetching && options.length === 0 && (
                    <div className="px-1 py-3">
                      <p className="text-sm text-ink-muted">No matches for “{debounced}”.</p>
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-3"
                        onClick={() => runSearch(debounced)}
                      >
                        See all results
                      </Button>
                    </div>
                  )}
                  {!isFetching && options.length > 0 && (
                    <ul id="search-results" role="listbox" className="divide-y divide-border">
                      {options.map((option) => {
                        if (option.kind === "product") {
                          return (
                            <li
                              key={option.id}
                              id={option.id}
                              role="option"
                              aria-selected={activeIndex === options.indexOf(option)}
                            >
                              <Link
                                href={`/category/product/${option.product.slug}`}
                                onMouseMove={() => setActiveIndex(options.indexOf(option))}
                                onClick={() => {
                                  saveRecent(option.product.name);
                                  setOpen(false);
                                }}
                                className={cn(
                                  "flex items-center gap-3 rounded-md px-2 py-2 transition-colors",
                                  activeIndex === options.indexOf(option) && "bg-muted"
                                )}
                              >
                                <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm bg-muted">
                                  <Image
                                    src={option.product.images[0].src}
                                    alt=""
                                    fill
                                    sizes="40px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-medium text-ink">{option.product.name}</p>
                                  <p className="text-xs text-ink-muted">
                                    {option.product.brand} · ${option.product.price.amount.toFixed(0)}
                                  </p>
                                </div>
                              </Link>
                            </li>
                          );
                        }
                        const selected = activeIndex === options.indexOf(option);
                        return (
                          <li key={option.id} id={option.id} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => activate(option)}
                              onMouseMove={() => setActiveIndex(options.indexOf(option))}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-md px-2 py-2.5 text-left text-sm text-ink transition-colors hover:bg-muted",
                                selected && "bg-muted"
                              )}
                            >
                              <Search className="h-4 w-4 shrink-0 text-ink-subtle" />
                              {option.term}
                              {option.kind === "all" && (
                                <span className="ml-auto text-xs text-ink-subtle">View all results</span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}