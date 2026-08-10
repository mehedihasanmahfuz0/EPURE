import type { Metadata } from "next";
import { AccountShell } from "@/features/account/components/account-shell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "My Account",
  description: `Manage your profile, orders and addresses at ${siteConfig.name}.`,
  alternates: { canonical: "/account" },
  openGraph: {
    title: `My Account — ${siteConfig.name}`,
    description: `Manage your profile, orders and addresses at ${siteConfig.name}.`,
    url: "/account",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `My Account — ${siteConfig.name}`,
    description: `Manage your profile, orders and addresses at ${siteConfig.name}.`,
  },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}