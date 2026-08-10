import type { Metadata } from "next";
import { AddressesPage } from "@/features/account/components/addresses-page";

export const metadata: Metadata = {
  title: "Addresses",
  description: "Manage your ÉPURE delivery addresses.",
};

export default function AddressesRoutePage() {
  return <AddressesPage />;
}