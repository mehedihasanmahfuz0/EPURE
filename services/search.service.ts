import type { SearchResult, SearchSuggestion, SortOption } from "@/types";
import { mockFetch } from "./mock/client";
import { categories } from "./mock/data/categories";
import { products } from "./mock/data/products";
import { popularSearches } from "./mock/data/popular-searches";

export interface SearchOptions {
  limit?: number;
  sort?: SortOption;
}

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[\s,._-]+/)
    .filter(Boolean);
}

export const searchService = {
  async search(query: string, options: SearchOptions = {}): Promise<SearchResult> {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { products: [], categories: [], suggestions: [], total: 0 };
    }
    const tokens = tokenize(q);
    const limit = options.limit ?? 12;

    return mockFetch(() => {
      const productScores = products
        .map((product) => {
          const name = `${product.name} ${product.brand}`.toLowerCase();
          const other = `${product.description} ${product.tags.join(" ")}`.toLowerCase();
          let score = 0;
          for (const t of tokens) {
            if (name.includes(t)) score += 3;
            else if (product.brand.toLowerCase().includes(t)) score += 2;
            if (other.includes(t)) score += 1;
          }
          return { product, score };
        })
        .filter((e) => e.score > 0)
        .sort((a, b) => b.score - a.score || b.product.reviewCount - a.product.reviewCount)
        .map((e) => e.product);

      const categoryMatches = categories.filter((c) =>
        tokens.some((t) => c.name.toLowerCase().includes(t) || c.slug.includes(t))
      );

      const branded = Array.from(
        new Set(
          tokens.flatMap((t) =>
            productScores.map((p) => p.name).filter((n) => n.toLowerCase().includes(t))
          )
        )
      ).slice(0, 4);

      const suggestions: SearchSuggestion[] = [
        ...branded.map((term) => ({ term, type: "product" as const })),
        ...categoryMatches.slice(0, 3).map((c) => ({ term: c.name, type: "category" as const })),
        ...popularSearches
          .filter((p) => p.includes(q))
          .slice(0, 2)
          .map((p) => ({ term: p, type: "query" as const })),
      ];

      return {
        products: productScores.slice(0, limit),
        categories: categoryMatches,
        suggestions,
        total: productScores.length,
      };
    });
  },

  async getPopularSearches(): Promise<string[]> {
    return mockFetch(() => popularSearches);
  },
};