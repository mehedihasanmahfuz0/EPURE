import type { Metadata } from "next";
import { CheckoutPage } from "@/features/checkout/components/checkout-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Checkout",
  description: `Secure checkout at ${siteConfig.name}.`,
  robots: { index: false, follow: false },
};

export default function CheckoutRoutePage() {
  return <CheckoutPage />;
}