import { siteConfig } from "@/config/site";

export const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96] as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
  "3xl": 1728,
} as const;

export const NAV_LINKS = siteConfig.nav.main;

export const FOOTER_LINKS = {
  shop: [
    { label: "New Arrivals", href: "/category/new-in" },
    { label: "Best Sellers", href: "/category/best-sellers" },
    { label: "Flash Sale", href: "/category/sale" },
    { label: "Drops", href: "/category/drops" },
  ],
  categories: [
    { label: "Men", href: "/category/men" },
    { label: "Women", href: "/category/women" },
    { label: "Kids", href: "/category/kids" },
    { label: "Footwear", href: "/category/footwear" },
  ],
  support: [
    { label: "Contact", href: "/account" },
    { label: "Shipping & Returns", href: "/" },
    { label: "Size Guide", href: "/" },
    { label: "FAQ", href: "/" },
  ],
  company: [
    { label: "Our Story", href: "#story" },
    { label: "Journal", href: "#journal" },
    { label: "Careers", href: "/" },
    { label: "Sustainability", href: "/" },
  ],
};