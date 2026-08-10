import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categoryService } from "@/services/category.service";
import { productService } from "@/services/product.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const [categories, products] = await Promise.all([
    categoryService.getCategories(),
    productService.getProducts({}, 1, 1000),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/cart`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/wishlist`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/search`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${base}/category/${category.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.data.map((product) => ({
    url: `${base}/category/product/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}