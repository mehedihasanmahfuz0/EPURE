export const queryKeys = {
  products: {
    all: ["products"] as const,
    lists: () => [...queryKeys.products.all, "list"] as const,
    list: (filters: object) => [...queryKeys.products.lists(), filters] as const,
    details: () => [...queryKeys.products.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.products.details(), id] as const,
    featured: ["products", "featured"] as const,
    trending: ["products", "trending"] as const,
    newArrivals: ["products", "new-arrivals"] as const,
    bestSellers: ["products", "best-sellers"] as const,
    related: (id: string) => ["products", "related", id] as const,
    recent: (ids: string[]) => ["products", "recent", ids] as const,
    flash: ["products", "flash"] as const,
    onSale: ["products", "on-sale"] as const,
    brands: ["products", "brands"] as const,
  },
  categories: {
    all: ["categories"] as const,
    lists: () => ["categories", "list"] as const,
    detail: (slug: string) => ["categories", "detail", slug] as const,
    tree: ["categories", "tree"] as const,
    stats: ["categories", "stats"] as const,
  },
  search: {
    all: ["search"] as const,
    query: (q: string) => ["search", q] as const,
    popular: ["search", "popular"] as const,
  },
  reviews: {
    all: ["reviews"] as const,
    list: (productId: string, page: number) => ["reviews", productId, page] as const,
  },
  cart: {
    all: ["cart"] as const,
  },
  profile: {
    all: ["profile"] as const,
    addresses: ["profile", "addresses"] as const,
  },
  orders: {
    all: ["orders"] as const,
    detail: (id: string) => ["orders", id] as const,
  },
};