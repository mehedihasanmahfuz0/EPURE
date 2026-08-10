import type { Metadata } from "next";
import { WishlistPage } from "@/features/wishlist/components/wishlist-page";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved ÉPURE pieces.",
};

export default function AccountWishlistRoutePage() {
  return <WishlistPage />;
}