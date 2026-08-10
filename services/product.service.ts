import type { PageResult, Product, SortOption } from "@/types";
import { mockFetch } from "./mock/client";
import { products } from "./mock/data/products";

const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating,
  newest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  "price-asc": (a, b) => a.price.amount - b.price.amount,
  "price-desc": (a, b) => b.price.amount - a.price.amount,
  rating: (a, b) => b.rating - a.rating,
  popular: (a, b) => b.reviewCount - a.reviewCount,
};

export interface ProductFilter {
  category?: string;
  categories?: string[];
  search?: string;
  brands?: string[];
  colors?: string[];
  sizes?: string[];
  minPrice?: number;
  maxPrice?: number;
  availability?: string;
  minRating?: number;
  onSaleOnly?: boolean;
  sort?: SortOption;
}

function matchesFilters(product: Product, filter: ProductFilter): boolean {
  if (filter.category && product.categoryId !== filter.category) return false;
  if (filter.categories?.length && !filter.categories.includes(product.categoryId)) return false;
  if (filter.search) {
    const q = filter.search.trim().toLowerCase();
    const haystack = `${product.name} ${product.brand} ${product.description} ${product.tags.join(" ")}`.toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  if (filter.minPrice && product.price.amount < filter.minPrice) return false;
  if (filter.maxPrice && product.price.amount > filter.maxPrice) return false;
  if (filter.onSaleOnly && !product.compareAtPrice) return false;
  if (filter.minRating && product.rating < filter.minRating) return false;
  if (filter.brands?.length && !filter.brands.includes(product.brand)) return false;
  if (filter.colors?.length && !filter.colors.some((c) => product.colors.includes(c))) return false;
  if (filter.sizes?.length && !filter.sizes.some((s) => product.sizes.includes(s))) return false;
  if (filter.availability && filter.availability !== "all" && product.availability !== filter.availability) {
    return false;
  }
  return true;
}

export const productService = {
  async getProductById(id: string): Promise<Product | null> {
    return mockFetch(() => products.find((p) => p.id === id) ?? null);
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    return mockFetch(() => products.find((p) => p.slug === slug) ?? null);
  },

  async getProducts(filter: ProductFilter = {}, page = 1, pageSize = 12): Promise<PageResult<Product>> {
    return mockFetch(() => {
      const filtered = products.filter((p) => matchesFilters(p, filter));
      const sort = filter.sort ? sorters[filter.sort] : sorters.featured;
      const sorted = [...filtered].sort(sort);
      const total = sorted.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      const current = Math.min(page, totalPages);
      const start = (current - 1) * pageSize;
      return {
        data: sorted.slice(start, start + pageSize),
        pagination: { page: current, pageSize, total, totalPages },
      };
    });
  },

  async getProductsByCategory(categoryId: string, page = 1, pageSize = 12): Promise<PageResult<Product>> {
    return this.getProducts({ category: categoryId }, page, pageSize);
  },

  async getFeaturedProducts(limit = 8): Promise<Product[]> {
    return mockFetch(() => products.filter((p) => p.isFeatured).slice(0, limit));
  },

  async getTrendingProducts(limit = 8): Promise<Product[]> {
    return mockFetch(() => products.filter((p) => p.isTrending).slice(0, limit));
  },

  async getNewArrivals(limit = 8): Promise<Product[]> {
    return mockFetch(() =>
      [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, limit)
    );
  },

  async getBestSellers(limit = 8): Promise<Product[]> {
    return this.getProducts({ sort: "popular" }, 1, limit).then((r) => r.data);
  },

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    return mockFetch(() => products.filter((p) => ids.includes(p.id)));
  },

  async getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
    return mockFetch(() => {
      const product = products.find((p) => p.id === productId);
      if (!product) return [];
      const sameCategory = products.filter(
        (p) => p.categoryId === product.categoryId && p.id !== productId
      );
      const charters = sameCategory.length >= limit ? sameCategory : [
        ...sameCategory,
        ...products.filter((p) => p.id !== productId && !sameCategory.includes(p)),
      ];
      return get(charters, limit);
    });
  },

  async getRecentlyViewed(ids: string[], limit = 4): Promise<Product[]> {
    return this.getProductsByIds(ids.slice(0, limit));
  },

  async getFlashSaleProducts(limit = 4): Promise<Product[]> {
    return mockFetch(() => products.filter((p) => p.compareAtPrice).slice(0, limit));
  },

  async getOnSaleProducts(limit = 8): Promise<Product[]> {
    return mockFetch(() => products.filter((p) => p.compareAtPrice).slice(0, limit));
  },

  async getBrands(): Promise<string[]> {
    return mockFetch(() => Array.from(new Set(products.map((p) => p.brand))).sort());
  },
};

function get<T>(arr: T[], count: number): T[] {
  const seen = new Set<number>();
  const result: T[] = [];
  while (result.length < Math.min(count, arr.length)) {
    const i = Math.floor(Math.random() * arr.length);
    if (!seen.has(i)) {
      seen.add(i);
      result.push(arr[i]);
    }
  }
  return result;
}