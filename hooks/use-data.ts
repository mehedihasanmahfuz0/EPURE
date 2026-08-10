"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCartStore } from "@/stores/cart";
import { productService, type ProductFilter } from "@/services/product.service";
import { categoryService } from "@/services/category.service";
import { searchService } from "@/services/search.service";
import { reviewService } from "@/services/review.service";
import { profileService } from "@/services/profile.service";
import { orderService } from "@/services/order.service";
import { cartService } from "@/services/cart.service";
import { queryKeys } from "@/constants/query-keys";

export function useProducts(filters: ProductFilter = {}, page = 1, pageSize = 12) {
  return useQuery({
    queryKey: queryKeys.products.list({ filters, page, pageSize }),
    queryFn: () => productService.getProducts(filters, page, pageSize),
    placeholderData: (prev) => prev,
  });
}

export const useFeaturedProducts = (limit = 8) =>
  useQuery({
    queryKey: [...queryKeys.products.featured, limit],
    queryFn: () => productService.getFeaturedProducts(limit),
  });

export const useTrendingProducts = (limit = 8) =>
  useQuery({
    queryKey: [...queryKeys.products.trending, limit],
    queryFn: () => productService.getTrendingProducts(limit),
  });

export const useNewArrivals = (limit = 8) =>
  useQuery({
    queryKey: [...queryKeys.products.newArrivals, limit],
    queryFn: () => productService.getNewArrivals(limit),
  });

export const useBestSellers = (limit = 8) =>
  useQuery({
    queryKey: [...queryKeys.products.bestSellers, limit],
    queryFn: () => productService.getBestSellers(limit),
  });

export const useProduct = (slug: string) =>
  useQuery({
    queryKey: queryKeys.products.detail(slug),
    queryFn: () => productService.getProductBySlug(slug),
    enabled: Boolean(slug),
  });

export const useRelatedProducts = (productId: string) =>
  useQuery({
    queryKey: queryKeys.products.related(productId),
    queryFn: () => productService.getRelatedProducts(productId),
    enabled: Boolean(productId),
  });

export const useRecentlyViewed = (ids: string[], limit = 4) =>
  useQuery({
    queryKey: queryKeys.products.recent(ids),
    queryFn: () => productService.getRecentlyViewed(ids, limit),
    enabled: ids.length > 0,
  });

export const useFlashSaleProducts = (limit = 4) =>
  useQuery({
    queryKey: [...queryKeys.products.flash, limit],
    queryFn: () => productService.getFlashSaleProducts(limit),
  });

export const useOnSaleProducts = (limit = 8) =>
  useQuery({
    queryKey: [...queryKeys.products.onSale, limit],
    queryFn: () => productService.getOnSaleProducts(limit),
  });

export const useBrands = () =>
  useQuery({
    queryKey: queryKeys.products.brands,
    queryFn: () => productService.getBrands(),
  });

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: () => categoryService.getCategories(),
  });
}

export function useCategory(slug: string | undefined) {
  return useQuery({
    queryKey: queryKeys.categories.detail(slug ?? ""),
    queryFn: () => categoryService.getCategoryBySlug(slug as string),
    enabled: Boolean(slug),
  });
}

export function useCategoryTree() {
  return useQuery({
    queryKey: queryKeys.categories.tree,
    queryFn: () => categoryService.getCategoryTree(),
  });
}

export function useCategoryProducts(categoryId: string, page = 1) {
  return useQuery({
    queryKey: ["categories", "products", categoryId, page],
    queryFn: () => categoryService.getProductsByCategory(categoryId, page),
    enabled: Boolean(categoryId),
  });
}

export function useSearch(query: string) {
  return useQuery({
    queryKey: queryKeys.search.query(query),
    queryFn: () => searchService.search(query),
    enabled: query.trim().length > 0,
    staleTime: 30_000,
  });
}

export function usePopularSearches() {
  return useQuery({
    queryKey: queryKeys.search.popular,
    queryFn: () => searchService.getPopularSearches(),
  });
}

export function useCart() {
  const items = useCartStore((s) => s.items);
  return useQuery({
    queryKey: queryKeys.cart.all,
    queryFn: () => cartService.getCart(items),
    enabled: items.length > 0,
  });
}

export function useReviews(productId: string, page = 1) {
  return useQuery({
    queryKey: queryKeys.reviews.list(productId, page),
    queryFn: () => reviewService.getReviews(productId, page),
    enabled: Boolean(productId),
  });
}

export function useAddReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { productId: string; rating: number; title: string; content: string; author: string }) =>
      reviewService.addReview(input.productId, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
    },
  });
}

export function useProfile() {
  return useQuery({
    queryKey: queryKeys.profile.all,
    queryFn: () => profileService.getProfile(),
  });
}

export function useAddresses() {
  return useQuery({
    queryKey: queryKeys.profile.addresses,
    queryFn: () => profileService.getAddresses(),
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { firstName: string; lastName: string; phone: string }) =>
      profileService.updateProfile(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.profile.all });
    },
  });
}

export function useOrders() {
  return useQuery({
    queryKey: queryKeys.orders.all,
    queryFn: () => orderService.getOrders(),
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id),
    queryFn: () => orderService.getOrderById(id),
    enabled: Boolean(id),
  });
}

export function useApplyCoupon() {
  return useMutation({
    mutationFn: (code: string) => cartService.applyCoupon(code),
  });
}