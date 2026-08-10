export const siteConfig = {
  name: "ÉPURE",
  legalName: "Épure Maison",
  tagline: "Refined fashion for the modern wardrobe",
  description:
    "ÉPURE curates premium apparel across men's and women's fashion, luxury essentials, streetwear, sportswear and accessories — designed to feel intentional, elegant and effortlessly modern.",
  url: "https://epure.example.com",
  locale: "en_US",
  defaultTheme: "light",
  currency: "USD",
  languages: ["en", "fr", "es", "de"],
  currencies: [
    { code: "USD", symbol: "$", label: "US Dollar" },
    { code: "EUR", symbol: "€", label: "Euro" },
    { code: "GBP", symbol: "£", label: "British Pound" },
    { code: "JPY", symbol: "¥", label: "Japanese Yen" },
    { code: "INR", symbol: "₹", label: "Indian Rupee" },
  ],
  announcement: "Complimentary express shipping on all orders over $120 — New Season now live",
  socials: {
    instagram: "https://instagram.com",
    x: "https://x.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    pinterest: "https://pinterest.com",
  },
  nav: {
    main: [
      { label: "New In", href: "/category/new-in" },
      { label: "Men", href: "/category/men" },
      { label: "Women", href: "/category/women" },
      { label: "Streetwear", href: "/category/streetwear" },
      { label: "Luxury", href: "/category/luxury" },
      { label: "Sportswear", href: "/category/sportswear" },
      { label: "Accessories", href: "/category/accessories" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;