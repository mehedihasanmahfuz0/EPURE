"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, ShieldCheck, Truck } from "@/components/icons/icons";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-title-soft" aria-hidden="true" />
      <Container className="relative py-16 sm:py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Mail className="h-6 w-6" />
          </span>
          <h2 className="mb-0 text-pretty">Join the Private List</h2>
          <p className="max-w-lg text-base leading-7 text-ink-muted">
            Early access to drops, members-only pricing and styling notes — straight to your inbox,
            twice a month. No noise.
          </p>

          <form
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              toast.success("You're on the list — welcome to Épure");
              setEmail("");
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11"
            />
            <Button type="submit" size="md">
              Subscribe
            </Button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4" /> Free shipping over $120
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" /> Secure checkout
            </span>
            <span>Unsubscribe anytime</span>
          </div>
        </div>
      </Container>
    </section>
  );
}