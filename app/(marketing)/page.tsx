import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/features/home/components/hero-section";
import { FeaturedCategories } from "@/features/home/components/featured-categories";
import { TrendingSection } from "@/features/home/components/trending-section";
import { NewArrivalsSection } from "@/features/home/components/new-arrivals-section";
import { FlashSaleSection } from "@/features/home/components/flash-sale-section";
import { EditorialBannerSection } from "@/features/home/components/editorial-banner-section";
import { FeaturedProductsSection } from "@/features/home/components/featured-products-section";
import { BrandStorySection } from "@/features/home/components/brand-story-section";
import { TestimonialsSection } from "@/features/home/components/testimonials-section";
import { InstagramSection } from "@/features/home/components/instagram-section";
import { NewsletterSection } from "@/features/home/components/newsletter-section";
import { BlogPreviewSection } from "@/features/home/components/blog-preview-section";
import { FeaturedCollectionBanner } from "@/features/home/components/featured-collection-banner";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "ÉPURE — Premium Fashion & Apparel",
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "ÉPURE — Premium Fashion & Apparel",
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ÉPURE — Premium Fashion & Apparel",
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteConfig.legalName,
          url: siteConfig.url,
          logo: `${siteConfig.url}/favicon.ico`,
          sameAs: Object.values(siteConfig.socials),
        }}
      />
      <HeroSection />
      <FeaturedCategories />
      <TrendingSection />
      <NewArrivalsSection />
      <FlashSaleSection />
      <FeaturedCollectionBanner />
      <EditorialBannerSection />
      <FeaturedProductsSection />
      <BrandStorySection />
      <TestimonialsSection />
      <InstagramSection />
      <NewsletterSection />
      <BlogPreviewSection />
    </>
  );
}