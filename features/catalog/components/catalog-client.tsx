"use client";

import { useMemo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SortOption } from "@/types";
import { useCategory, useCategories, useProducts } from "@/hooks/use-data";
import { ProductCard } from "@/components/product/product-card";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterSidebar, DEFAULT_FILTERS, type FilterState } from "@/features/catalog/components/filter-sidebar";
import { SortToolbar } from "@/features/catalog/components/sort-toolbar";
import { useRouter, usePathname } from "next/navigation";

interface CatalogClientProps {
  categorySlug?: string;
  searchQuery?: string;
}

const PAGE_SIZE = 12;

function buildFilter(filters: FilterState, categoryIds?: string[], search?: string) {
  return {
    category: categoryIds?.length === 1 ? categoryIds[0] : undefined,
    categories: categoryIds,
    search,
    brands: filters.brands.length ? filters.brands : undefined,
    colors: filters.colors.length ? filters.colors : undefined,
    sizes: filters.sizes.length ? filters.sizes : undefined,
    minPrice: filters.minPrice || undefined,
    maxPrice: filters.maxPrice || undefined,
    availability: filters.availability === "all" ? undefined : filters.availability,
    minRating: filters.minRating || undefined,
    onSaleOnly: filters.onSaleOnly || undefined,
  };
}

export function CatalogClient({ categorySlug, searchQuery }: CatalogClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>("featured");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { data: category } = useCategory(categorySlug);
  const { data: allCategories } = useCategories();
  const categoryIds = useMemo(() => {
    if (!category) return undefined;
    if (!category.children?.length) return [category.id];
    return [category.id, ...category.children.map((child) => child.id)];
  }, [category]);

  const selectedCategory = useMemo(() => {
    if (!filters.category) return undefined;
    return allCategories?.find((c) => c.id === filters.category);
  }, [allCategories, filters.category]);

  const effectiveCategoryIds = useMemo(() => {
    if (!selectedCategory) return categoryIds;
    if (!selectedCategory.children?.length) return [selectedCategory.id];
    return [selectedCategory.id, ...selectedCategory.children.map((child) => child.id)];
  }, [selectedCategory, categoryIds]);

  const productFilter = useMemo(
    () => buildFilter(filters, effectiveCategoryIds, searchQuery),
    [filters, effectiveCategoryIds, searchQuery]
  );
  const { data: result, isLoading } = useProducts(productFilter, page, PAGE_SIZE);

  const parentCategory = useMemo(() => {
    if (!category?.parentId) return undefined;
    return allCategories?.find((c) => c.id === category.parentId);
  }, [category, allCategories]);

  const activeCount = useMemo(() => {
    let count = 0;
    if (filters.category) count += 1;
    if (filters.brands.length) count += filters.brands.length;
    if (filters.colors.length) count += filters.colors.length;
    if (filters.sizes.length) count += filters.sizes.length;
    if (filters.minPrice || filters.maxPrice !== DEFAULT_FILTERS.maxPrice) count += 1;
    if (filters.availability !== "all") count += 1;
    if (filters.minRating) count += 1;
    if (filters.onSaleOnly) count += 1;
    return count;
  }, [filters]);

  const handleFilterChange = useCallback((next: FilterState) => {
    setFilters(next);
    setPage(1);
  }, []);

  const handleClear = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  }, []);

  const handleSortChange = useCallback((next: SortOption) => {
    setSort(next);
    setPage(1);
  }, []);

  const handlePageChange = (next: number) => {
    setPage(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    router.replace(`${pathname}?page=${next}`, { scroll: false });
  };

  const title = searchQuery ? `Search results for "${searchQuery}"` : (category?.name ?? "Shop");
  const crumbLabel = searchQuery ? "Search" : (category?.name ?? "Shop");

  return (
    <Container className="py-10">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          ...(parentCategory
            ? [{ label: parentCategory.name, href: `/category/${parentCategory.slug}` }]
            : []),
          { label: crumbLabel, href: pathname },
        ]}
      />

      <div className="mb-8 mt-4 flex items-end justify-between gap-4">
        <div>
          <h1 className="mb-0 font-display text-3xl !font-semibold !leading-tight text-ink sm:text-4xl">
            {title}
          </h1>
          {!searchQuery && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
              {category?.description || "Explore the full ÉPURE collection — responsibly made, seasonless pieces."}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <div className="hidden lg:block">
          <FilterSidebar
            filters={filters}
            onChange={handleFilterChange}
            onClear={handleClear}
            activeCount={activeCount}
          />
        </div>

        <div className="min-w-0 space-y-5">
          <SortToolbar
            total={result?.pagination.total ?? 0}
            sort={sort}
            onSortChange={handleSortChange}
            onToggleFilters={() => setMobileFiltersOpen((open) => !open)}
          />

          {mobileFiltersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden"
            >
              <FilterSidebar
                filters={filters}
                onChange={handleFilterChange}
                onClear={handleClear}
                activeCount={activeCount}
                mobile
              />
            </motion.div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {Array.from({ length: PAGE_SIZE }).map((_, index) => (
                <div key={index} className="space-y-3">
                  <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : result && result.data.length > 0 ? (
            <>
              <motion.div
                layout
                className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {result.data.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
              {result.pagination.totalPages > 1 && (
                <Pagination
                  page={result.pagination.page}
                  totalPages={result.pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          ) : (
            <EmptyState
              title="No products found"
              description="Try adjusting your filters, or explore the full collection."
              actionLabel="Clear filters"
              onAction={handleClear}
            />
          )}
        </div>
      </div>
    </Container>
  );
}