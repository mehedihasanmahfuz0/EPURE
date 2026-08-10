import type { ProductReview, ReviewPage } from "@/types";
import { mockFetch } from "./mock/client";
import { getReviewsForProduct } from "./mock/data/reviews";

export const reviewService = {
  async getReviews(productId: string, page = 1, pageSize = 6): Promise<ReviewPage> {
    return mockFetch(() => getReviewsForProduct(productId, page, pageSize));
  },

  async addReview(
    productId: string,
    input: Pick<ProductReview, "rating" | "title" | "content" | "author">
  ): Promise<ProductReview> {
    return mockFetch(() => {
      const review: ProductReview = {
        id: `r-${Date.now()}`,
        productId,
        verified: false,
        helpfulVotes: 0,
        createdAt: new Date().toISOString().slice(0, 10),
        ...input,
      };
      return review;
    }, 400);
  },
};