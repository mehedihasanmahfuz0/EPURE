import type { Metadata } from "next";
import { SettingsPage } from "@/features/account/components/settings-page";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your ÉPURE account preferences and notifications.",
};

export default function SettingsRoutePage() {
  return <SettingsPage />;
}