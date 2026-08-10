"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth";
import { Bell, Mail, Moon, ShieldCheck } from "@/components/icons/icons";

const SETTINGS_KEY = "epure-settings";

interface SettingsState {
  newsletter: boolean;
  orderUpdates: boolean;
  promotions: boolean;
  reducedMotion: boolean;
}

const DEFAULT_SETTINGS: SettingsState = {
  newsletter: true,
  orderUpdates: true,
  promotions: false,
  reducedMotion: false,
};

function loadSettings(): SettingsState {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? "null");
    return { ...DEFAULT_SETTINGS, ...(parsed && typeof parsed === "object" ? parsed : {}) } as SettingsState;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function SettingsPage() {
  const [settings, setSettings] = useState<SettingsState>(loadSettings);
  const [saved, setSaved] = useState(false);
  const user = useAuthStore((s) => s.user);

  const update = (key: keyof SettingsState, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const save = () => {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setSaved(true);
    toast.success("Settings saved");
  };

  const toggle = (key: keyof SettingsState, label: string) => (
    <Toggle checked={settings[key]} onChange={(value) => update(key, value)} label={label} />
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-0 font-display !text-3xl !font-semibold !leading-tight text-ink">
          Settings
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Manage notifications and account preferences.
        </p>
      </div>

      <div className="space-y-5 rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Mail size={16} />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Email preferences</p>
            <p className="text-xs text-ink-muted">
              {user.isAuthenticated ? user.email : "You are browsing as a guest"}
            </p>
          </div>
        </div>

        <SettingRow
          icon={Mail}
          title="Newsletter"
          description="Receive the seasonal edit and styling stories."
          control={toggle("newsletter", "Newsletter")}
        />
        <SettingRow
          icon={Bell}
          title="Order updates"
          description="Shipping confirmations and delivery notifications."
          control={toggle("orderUpdates", "Order updates")}
        />
        <SettingRow
          icon={Mail}
          title="Promotions"
          description="Offers, private sales and early access."
          control={toggle("promotions", "Promotions")}
        />
        <SettingRow
          icon={Moon}
          title="Reduced motion"
          description="Limit decorative animation across the store."
          control={toggle("reducedMotion", "Reduced motion")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={save}>Save changes</Button>
        {saved && (
          <span className="flex items-center gap-1.5 text-xs text-success">
            <ShieldCheck size={14} /> Saved
          </span>
        )}
      </div>
    </div>
  );
}

function SettingRow({
  icon: Icon,
  title,
  description,
  control,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-ink-muted">
          <Icon size={15} />
        </span>
        <div>
          <p className="text-sm font-medium text-ink">{title}</p>
          <p className="text-xs text-ink-muted">{description}</p>
        </div>
      </div>
      {control}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative h-6 w-11 shrink-0 rounded-full border border-border transition-colors"
      style={{
        backgroundColor: checked ? "var(--color-accent)" : "transparent",
      }}
    >
      <span
        aria-hidden="true"
        className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-surface shadow-sm transition-all"
        style={{
          left: checked ? "calc(100% - 1.125rem)" : "0.25rem",
          backgroundColor: checked ? "var(--color-surface)" : "var(--color-ink-subtle)",
        }}
      />
    </button>
  );
}