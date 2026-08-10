"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { WishlistDrawer } from "@/components/layout/wishlist-drawer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SearchOverlay } from "@/components/layout/search-overlay";

export function StoreShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1 pt-[104px]">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <MobileNav />
      <SearchOverlay />
    </div>
  );
}