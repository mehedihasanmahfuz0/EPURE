import type { Metadata } from "next";
import { CatalogClient } from "@/features/catalog/components/catalog-client";
import { siteConfig } from "@/config/site";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const title = query ? `Search results for "${query}"` : "Search";
  const description = `Search the ${siteConfig.name} collection for ${query ? `"${query}"` : "new pieces, best sellers and more"}.`;
  return {
    title,
    description,
    alternates: {
      canonical: query ? `/search?q=${encodeURIComponent(query)}` : "/search",
    },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description,
      url: query ? `/search?q=${encodeURIComponent(query)}` : "/search",
      siteName: siteConfig.name,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${title} — ${siteConfig.name}`,
      description,
    },
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  return <CatalogClient searchQuery={query || undefined} />;
}