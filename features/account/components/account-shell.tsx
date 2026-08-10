"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";
import { useProfile } from "@/hooks/use-data";
import { initials } from "@/utils/format";
import { cn } from "@/utils/cn";
import { User, Package, MapPin, Heart, Settings, LogOut } from "@/components/icons/icons";
import { useAuthStore } from "@/stores/auth";

const links = [
  { href: "/account", label: "Overview", icon: User },
  { href: "/account/profile", label: "Profile", icon: User },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/settings", label: "Settings", icon: Settings },
];

export function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: profile } = useProfile();
  const signOut = useAuthStore((s) => s.signOut);

  return (
    <Container className="py-10">
      <div className="grid gap-6 lg:gap-8 lg:grid-cols-[260px_1fr]">
        <aside>
          <div className="rounded-lg border border-border bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                {profile ? initials(profile.firstName, profile.lastName) : "…"}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {profile ? `${profile.firstName} ${profile.lastName}` : "Loading…"}
                </p>
                <p className="truncate text-xs text-ink-muted">{profile?.email}</p>
              </div>
            </div>

            <nav aria-label="Account" className="mt-5 flex flex-col gap-1">
              {links.map(({ href, label, icon: Icon }) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-accent-soft text-accent"
                        : "text-ink-muted hover:bg-muted hover:text-ink"
                    )}
                  >
                    <Icon size={16} />
                    {label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={signOut}
                className="mt-1 flex items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-ink-muted transition-colors hover:bg-muted hover:text-error"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </nav>
          </div>
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </Container>
  );
}