import type { Metadata } from "next";
import { WishlistPage } from "@/features/wishlist/components/wishlist-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Wishlist",
  description: `Your saved pieces at ${siteConfig.name}.`,
  alternates: { canonical: "/wishlist" },
  openGraph: {
    title: `Wishlist — ${siteConfig.name}`,
    description: `Your saved pieces at ${siteConfig.name}.`,
    url: "/wishlist",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Wishlist — ${siteConfig.name}`,
    description: `Your saved pieces at ${siteConfig.name}.`,
  },
};

export default function WishlistRoutePage() {
  return <WishlistPage />;
}