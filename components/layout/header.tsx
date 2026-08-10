"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { siteConfig } from "@/config/site";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useUiStore } from "@/stores/ui";
import { useThemeStore } from "@/stores/theme";
import { MegaMenu } from "@/components/layout/mega-menu";
import { Check } from "@/components/icons/icons";
import {
  Globe,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  Wallet,
} from "@/components/icons/icons";

const LANGUAGE_LABELS: Record<string, string> = {
  en: "EN",
  fr: "FR",
  es: "ES",
  de: "DE",
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const setCartOpen = useCartStore((s) => s.setOpen);
  const setWishlistOpen = useUiStore((s) => s.setWishlistOpen);
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);
  const mode = useThemeStore((s) => s.mode);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const isDark = mounted && mode === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="bg-primary text-primary-fg">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-3 py-2 text-center text-[10px] sm:text-xs tracking-wide">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {siteConfig.announcement}
        </p>
      </div>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-border bg-surface/90 shadow-card backdrop-blur-md"
            : "border-transparent bg-background/60 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-4 lg:px-8">
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-muted"
            >
              <Menu size={20} />
            </button>
          </div>

          <Link
            href="/"
            className="font-display text-lg sm:text-xl font-semibold tracking-[0.28em] text-ink transition-opacity hover:opacity-80 truncate max-w-[140px] sm:max-w-none"
          >
            {siteConfig.name}
          </Link>

          <MegaMenu />

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-muted"
            >
              <Search size={20} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-muted"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-muted sm:flex"
            >
              <User size={20} />
            </Link>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-muted"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-fg">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-muted"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-fg">
                  {cartCount}
                </span>
              )}
            </button>

            <CurrencySelector />
            <LanguageSelector />
          </div>
        </div>
      </div>
    </header>
  );
}

function CurrencySelector() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const currency = useUiStore((s) => s.currency);
  const setCurrency = useUiStore((s) => s.setCurrency);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative hidden xl:block">
      <button
        type="button"
        aria-label="Change currency"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-1 rounded-md px-2 text-sm font-medium text-ink-muted transition-colors hover:bg-muted hover:text-ink"
      >
        <Wallet size={16} />
        {currency}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-md border border-border bg-surface py-1 shadow-card">
          {siteConfig.currencies.map((option) => (
            <button
              key={option.code}
              type="button"
              onClick={() => {
                setCurrency(option.code);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm text-ink-muted transition-colors hover:bg-muted hover:text-ink"
            >
              <span>
                {option.symbol} {option.code}
              </span>
              {currency === option.code && <Check size={14} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const language = useUiStore((s) => s.language);
  const setLanguage = useUiStore((s) => s.setLanguage);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative hidden xl:block">
      <button
        type="button"
        aria-label="Change language"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-1 rounded-md px-2 text-sm font-medium text-ink-muted transition-colors hover:bg-muted hover:text-ink"
      >
        <Globe size={16} />
        {LANGUAGE_LABELS[language] ?? language}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-32 overflow-hidden rounded-md border border-border bg-surface py-1 shadow-card">
          {siteConfig.languages.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setLanguage(code);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm text-ink-muted transition-colors hover:bg-muted hover:text-ink"
            >
              <span className="uppercase">{code}</span>
              {language === code && <Check size={14} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}