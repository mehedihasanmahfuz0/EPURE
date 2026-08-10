import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryService } from "@/services/category.service";
import { CatalogClient } from "@/features/catalog/components/catalog-client";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await categoryService.getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description || `${category.name} at ${siteConfig.name} — responsibly made, seasonless pieces.`,
    alternates: { canonical: `/category/${slug}` },
    openGraph: {
      title: `${category.name} — ${siteConfig.name}`,
      description: category.description || `${category.name} at ${siteConfig.name}`,
      url: `/category/${slug}`,
      siteName: siteConfig.name,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await categoryService.getCategoryBySlug(slug);
  if (!category) notFound();

  const jsonLdBreadcrumb = [
    { name: "Home", url: siteConfig.url },
    ...(category.parentId
      ? ([{ name: "Shop", url: `${siteConfig.url}/category` }] as const)
      : []),
    { name: category.name, url: `${siteConfig.url}/category/${slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={jsonLdBreadcrumb} />
      <CatalogClient categorySlug={slug} />
    </>
  );
}

export async function generateStaticParams() {
  const categories = await categoryService.getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}