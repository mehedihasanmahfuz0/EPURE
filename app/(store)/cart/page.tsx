import type { Metadata } from "next";
import { CartPage } from "@/features/cart/components/cart-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: `Review your bag and checkout securely at ${siteConfig.name}.`,
  alternates: { canonical: "/cart" },
  openGraph: {
    title: `Shopping Bag — ${siteConfig.name}`,
    description: `Review your bag and checkout securely at ${siteConfig.name}.`,
    url: "/cart",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Shopping Bag — ${siteConfig.name}`,
    description: `Review your bag and checkout securely at ${siteConfig.name}.`,
  },
};

export default function CartRoutePage() {
  return <CartPage />;
}