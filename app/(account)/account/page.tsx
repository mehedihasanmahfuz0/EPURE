import type { Metadata } from "next";
import { AccountOverview } from "@/features/account/components/account-overview";

export const metadata: Metadata = {
  title: "Overview",
  description: "Your ÉPURE account overview.",
};

export default function AccountOverviewPage() {
  return <AccountOverview />;
}