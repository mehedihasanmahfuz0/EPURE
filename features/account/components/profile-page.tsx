"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfile, useUpdateProfile } from "@/hooks/use-data";
import { formatDate } from "@/utils/format";

export function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [dirty, setDirty] = useState(false);

  const [prevProfileId, setPrevProfileId] = useState<string | undefined>();
  if (profile && profile.id !== prevProfileId) {
    setPrevProfileId(profile.id);
    setFirstName(profile.firstName);
    setLastName(profile.lastName);
    setPhone(profile.phone ?? "");
    setDirty(false);
  }

  if (isLoading && !profile) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-80 w-full rounded-lg" />
      </div>
    );
  }

  if (!profile) return null;

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile(
      { firstName: firstName.trim(), lastName: lastName.trim(), phone: phone.trim() },
      {
        onSuccess: () => {
          setDirty(false);
          toast.success("Profile updated");
        },
        onError: () => toast.error("Something went wrong. Please try again."),
      }
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-0 font-display !text-3xl !font-semibold !leading-tight text-ink">
          Profile
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Member since {formatDate(profile.joinedAt)}
        </p>
      </div>

      <form onSubmit={submit} className="grid gap-5 rounded-lg border border-border bg-surface p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="First name"
            value={firstName}
            onChange={(value) => {
              setFirstName(value);
              setDirty(true);
            }}
            placeholder="Adrian"
          />
          <Field
            label="Last name"
            value={lastName}
            onChange={(value) => {
              setLastName(value);
              setDirty(true);
            }}
            placeholder="Moreau"
          />
        </div>

        <Field label="Email" value={profile.email} disabled placeholder="you@example.com" />
        <p className="-mt-2 text-xs text-ink-muted">
          Your email is used for order confirmations and cannot be changed here.
        </p>

        <Field
          label="Phone"
          value={phone}
          onChange={(value) => {
            setPhone(value);
            setDirty(true);
          }}
          placeholder="+1 415 555 0132"
        />

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <Button type="submit" disabled={isPending || !dirty}>
            {isPending ? "Saving…" : "Save changes"}
          </Button>
          {!dirty && (
            <span className="text-xs text-ink-muted">No unsaved changes</span>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink-subtle">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle disabled:cursor-not-allowed disabled:opacity-60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}