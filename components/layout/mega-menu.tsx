"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCategories } from "@/hooks/use-data";
import { siteConfig } from "@/config/site";
import { ChevronDown } from "@/components/icons/icons";

export function MegaMenu() {
  const { data: categories } = useCategories();
  const [activeIndex, setActiveIndex] = useState(-1);
  const closeTimer = useRef<number | null>(null);

  const openMenu = (index: number) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setActiveIndex(index);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActiveIndex(-1), 120);
  };

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  return (
    <nav className="hidden items-center lg:flex" aria-label="Main navigation">
      {siteConfig.nav.main.slice(0, 5).map((link, index) => {
        const category = categories?.find((c) => c.slug === link.href.replace("/category/", ""));
        const children = category?.children?.length ? category.children : undefined;
        return (
          <div
            key={link.href}
            className="relative"
            onMouseEnter={() => openMenu(index)}
            onMouseLeave={scheduleClose}
          >
            <Link
              href={link.href}
              aria-expanded={activeIndex === index}
              aria-haspopup={children ? "true" : undefined}
              onFocus={() => openMenu(index)}
              onBlur={scheduleClose}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-muted hover:text-ink"
            >
              {link.label}
              {children && (
                <ChevronDown
                  size={13}
                  className={activeIndex === index ? "rotate-180 text-accent" : "text-ink-subtle"}
                  style={{ transition: "transform 0.2s ease" }}
                />
              )}
            </Link>
            <AnimatePresence>
              {children && activeIndex === index && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  onFocus={cancelClose}
                  className="absolute left-0 top-full z-50 mt-2 min-w-56 rounded-lg border border-border bg-surface p-2 shadow-modal"
                >
                  <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                    {category?.name}
                  </p>
                  <ul>
                    {children.map((child) => (
                      <li key={child.id}>
                        <Link
                          href={`/category/${child.slug}`}
                          onFocus={cancelClose}
                          className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-muted hover:text-ink"
                        >
                          {child.name}
                          {typeof child.productCount === "number" && (
                            <span className="text-xs text-ink-subtle">{child.productCount}</span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}