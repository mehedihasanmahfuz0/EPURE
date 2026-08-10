import type { Category, PageResult, Product } from "@/types";
import { mockFetch } from "./mock/client";
import { categories } from "./mock/data/categories";
import { products } from "./mock/data/products";

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    return mockFetch(() => categories);
  },

  async getCategoryById(id: string): Promise<Category | null> {
    return mockFetch(() => categories.find((c) => c.id === id) ?? null);
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return mockFetch(() => categories.find((c) => c.slug === slug) ?? null);
  },

  async getCategoryTree(): Promise<Category[]> {
    return mockFetch(() => categories.filter((c) => !c.parentId));
  },

  async getSubCategories(parentId: string): Promise<Category[]> {
    return mockFetch(() => categories.filter((c) => c.parentId === parentId));
  },

  async getProductsByCategory(categoryId: string, page = 1, pageSize = 12): Promise<PageResult<Product>> {
    return mockFetch(() => {
      const data = products.filter((p) => p.categoryId === categoryId);
      const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
      const start = (page - 1) * pageSize;
      return {
        data: data.slice(start, start + pageSize),
        pagination: { page, pageSize, total: data.length, totalPages },
      };
    });
  },

  async getCategoryStats(): Promise<Record<string, number>> {
    return mockFetch(() => {
      const stats: Record<string, number> = {};
      for (const p of products) stats[p.categoryId] = (stats[p.categoryId] ?? 0) + 1;
      return stats;
    });
  },
};