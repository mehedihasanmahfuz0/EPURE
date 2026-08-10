"use client";

import Link from "next/link";
import { Drawer } from "@/components/ui/drawer";
import { useUiStore } from "@/stores/ui";
import { useCategories } from "@/hooks/use-data";
import { siteConfig } from "@/config/site";
import { ChevronRight } from "@/components/icons/icons";

export function MobileNav() {
  const isOpen = useUiStore((s) => s.mobileNavOpen);
  const setOpen = useUiStore((s) => s.setMobileNavOpen);
  const { data: categories } = useCategories();

  return (
    <Drawer open={isOpen} onClose={() => setOpen(false)} side="left" title="Menu">
      <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile navigation">
        <ul className="space-y-1">
          {siteConfig.nav.main.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-muted"
              >
                {link.label}
                <ChevronRight className="h-4 w-4 text-ink-subtle" />
              </Link>
            </li>
          ))}
        </ul>

        {categories && categories.length > 0 && (
          <>
            <p className="mt-6 px-3 text-xs font-semibold uppercase tracking-widest text-ink-subtle">
              Categories
            </p>
            <ul className="mt-2 space-y-1">
              {categories.slice(0, 8).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/category/${category.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm text-ink-muted transition-colors hover:bg-muted hover:text-ink"
                  >
                    {category.name}
                    <ChevronRight size={14} className="text-ink-subtle" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </nav>
    </Drawer>
  );
}