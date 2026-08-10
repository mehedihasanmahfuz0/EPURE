"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FOOTER_LINKS } from "@/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  CreditCard,
  Facebook,
  Instagram,
  Mail,
  Pinterest,
  Twitter,
  Youtube,
} from "@/components/icons/icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-3 py-12 sm:px-6 lg:px-8 sm:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-[0.28em] text-ink transition-opacity hover:opacity-80"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink-muted">
              {siteConfig.tagline}. Thoughtfully sourced fabrics, precise tailoring, and pieces
              designed to last.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[
                { label: "Instagram", Icon: Instagram, href: siteConfig.socials.instagram },
                { label: "Twitter", Icon: Twitter, href: siteConfig.socials.x },
                { label: "Facebook", Icon: Facebook, href: siteConfig.socials.facebook },
                { label: "YouTube", Icon: Youtube, href: siteConfig.socials.youtube },
                { label: "Pinterest", Icon: Pinterest, href: siteConfig.socials.pinterest },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-ink-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="font-display mb-4 !text-sm !font-semibold uppercase tracking-widest text-ink">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <h3 className="font-display mb-4 !text-sm !font-semibold uppercase tracking-widest text-ink">
              Newsletter
            </h3>
            <p className="text-sm text-ink-muted">Early access to drops and private sales.</p>
            <form
              className="mt-4 flex flex-col gap-2 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Welcome to the Épure list — check your inbox");
              }}
            >
              <Input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="h-11"
              />
              <Button type="submit" size="md">
                <Mail size={16} />
                Subscribe
              </Button>
            </form>
            <div className="mt-6 flex items-center gap-2 text-ink-subtle">
              <CreditCard size={18} />
              <span className="text-xs">Visa · Mastercard · Amex · PayPal</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-ink-muted">
            <Link href="/" className="transition-colors hover:text-ink">Privacy</Link>
            <Link href="/" className="transition-colors hover:text-ink">Terms</Link>
            <Link href="/" className="transition-colors hover:text-ink">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}