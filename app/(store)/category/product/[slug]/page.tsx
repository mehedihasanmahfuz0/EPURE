import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productService } from "@/services/product.service";
import { ProductDetail } from "@/features/catalog/components/product-detail";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BreadcrumbJsonLd, ProductJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await productService.getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 158),
    alternates: { canonical: `/category/product/${slug}` },
    openGraph: {
      title: `${product.name} — ${siteConfig.name}`,
      description: product.description.slice(0, 158),
      url: `/category/product/${slug}`,
      images: [{ url: product.images[0]?.src ?? "" }],
      siteName: siteConfig.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ${siteConfig.name}`,
      description: product.description.slice(0, 158),
      images: [product.images[0]?.src ?? ""],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await productService.getProductBySlug(slug);
  if (!product) notFound();

  const crumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Shop", url: `${siteConfig.url}/category/women` },
    { name: product.name, url: `${siteConfig.url}/category/product/${product.slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <ProductJsonLd product={product} />
      <Container className="py-10">
        <Breadcrumb
          className="mb-6"
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/category/women" },
            { label: product.name },
          ]}
        />
        <ProductDetail product={product} />
      </Container>
    </>
  );
}

export async function generateStaticParams() {
  const products = await productService.getProducts({}, 1, 1000);
  return products.data.map((product) => ({ slug: product.slug }));
}