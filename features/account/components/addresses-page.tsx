"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { useAddresses } from "@/hooks/use-data";
import { MapPin, Plus, Trash } from "@/components/icons/icons";
import type { Address } from "@/types";

export function AddressesPage() {
  const { data: addresses, isLoading } = useAddresses();
  const [formOpen, setFormOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <Skeleton key={i} className="h-44 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="mb-0 font-display !text-3xl !font-semibold !leading-tight text-ink">
            Addresses
          </h1>
          <p className="mt-1 text-sm text-ink-muted">Manage your delivery addresses.</p>
        </div>
        <Button size="sm" onClick={() => setFormOpen(true)}>
          <Plus size={14} /> Add address
        </Button>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {(addresses ?? []).map((address) => (
          <AddressCard key={address.id} address={address} />
        ))}
      </ul>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Add address" labelledBy="add-address-title">
        <AddressForm onDone={() => setFormOpen(false)} />
      </Modal>
    </div>
  );
}

function AddressCard({ address }: { address: Address }) {
  return (
    <li className="group rounded-lg border border-border bg-surface p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
            <MapPin size={15} />
          </span>
          <p className="text-sm font-semibold text-ink">{address.label}</p>
          {address.isDefault && <Badge variant="success">Default</Badge>}
        </div>
        <button
          type="button"
          aria-label={`Delete ${address.label} address`}
          onClick={() => toast.info("Address management is demo-only in this preview.")}
          className="text-ink-subtle opacity-0 transition-all hover:text-error group-hover:opacity-100"
        >
          <Trash size={15} />
        </button>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-muted">
        {address.firstName} {address.lastName}
        <br />
        {address.line1}
        {address.line2 ? (
          <>
            <br />
            {address.line2}
          </>
        ) : null}
        <br />
        {address.city}, {address.state} {address.zip}
        <br />
        {address.country}
      </p>
    </li>
  );
}

function AddressForm({ onDone }: { onDone: () => void }) {
  const [submitting, setSubmitting] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Address saved");
      onDone();
    }, 500);
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" aria-labelledby="add-address-title">
      <h2 id="add-address-title" className="sr-only">
        Add a new address
      </h2>
      <Field label="First name" name="firstName" placeholder="Adrian" />
      <Field label="Last name" name="lastName" placeholder="Moreau" />
      <div className="sm:col-span-2">
        <Field label="Street address" name="line1" placeholder="18 Lombard Street" />
      </div>
      <div className="sm:col-span-2">
        <Field label="Apartment, suite (optional)" name="line2" placeholder="Apt 4B" />
      </div>
      <Field label="City" name="city" placeholder="San Francisco" />
      <Field label="State" name="state" placeholder="CA" />
      <Field label="ZIP / Postcode" name="zip" placeholder="94111" />
      <Field label="Country" name="country" placeholder="United States" />
      <div className="sm:col-span-2">
        <Button type="submit" fullWidth disabled={submitting}>
          {submitting ? "Saving…" : "Save address"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  className,
}: {
  label: string;
  name: string;
  placeholder: string;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink-subtle">
        {label}
      </span>
      <input
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}