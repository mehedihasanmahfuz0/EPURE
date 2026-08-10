import type { ProductReview, ReviewPage, Pagination } from "@/types";

const reviewsSeed: Omit<ProductReview, "id">[] = [
  {
    productId: "p-001",
    author: "Jonas R.",
    rating: 5,
    title: "Perfect drape, washes beautifully",
    content:
      "Fits even better than expected — the oversized cut is intentional, not sloppy. It's been through the wash three times with zero shrinkage.",
    createdAt: "2026-01-18",
    verified: true,
    helpfulVotes: 32,
  },
  {
    productId: "p-001",
    author: "Maya T.",
    rating: 4,
    title: "Lovely shirt, size up",
    content:
      "Beautiful hand-feel and the colour is exactly as shown. The fit runs a touch slim for an 'oversized' cut so I'd size up one.",
    createdAt: "2026-01-10",
    verified: true,
    helpfulVotes: 19,
  },
  {
    productId: "p-002",
    author: "Andre K.",
    rating: 5,
    title: "Better than jackets twice the price",
    content:
      "The half-canvas construction is real — you can feel it the moment you put it on. The shoulder line is flawless.",
    createdAt: "2025-12-20",
    verified: true,
    helpfulVotes: 54,
  },
  {
    productId: "p-002",
    author: "Sofia M.",
    rating: 5,
    title: "Impeccable",
    content:
      "Wore it to a wedding and got asked where it was from three times. Bulky enough to layer, clean enough for an evening.",
    createdAt: "2025-12-29",
    verified: true,
    helpfulVotes: 41,
  },
  {
    productId: "p-004",
    author: "Camille W.",
    rating: 5,
    title: "The most flattering thing I own",
    content:
      "The silk is heavy enough to sculpt but light enough to flow. The wrap tie stays put all day. Genuinely transformative.",
    createdAt: "2026-01-14",
    verified: true,
    helpfulVotes: 63,
  },
  {
    productId: "p-004",
    author: "Priya S.",
    rating: 5,
    title: "Red-carpet ready",
    content:
      "Photographs beautifully and the colour depth is richer in person. Worth every penny.",
    createdAt: "2026-01-19",
    verified: true,
    helpfulVotes: 28,
  },
  {
    productId: "p-006",
    author: "Diego H.",
    rating: 4,
    title: "Great bounce, runs narrow",
    content:
      "Cushioning is genuinely responsive and the mesh keeps feet cool. I'd recommend half a size up if you have a wider foot.",
    createdAt: "2026-01-09",
    verified: true,
    helpfulVotes: 22,
  },
  {
    productId: "p-006",
    author: "Lena F.",
    rating: 5,
    title: "My daily pair now",
    content:
      "Comfortable the first hour, which is rare for performance shoes. The red pops beautifully against everything.",
    createdAt: "2026-01-20",
    verified: true,
    helpfulVotes: 37,
  },
  {
    productId: "p-010",
    author: "Noor A.",
    rating: 5,
    title: "Heavyweight and structured",
    content:
      "The nylon is dense and the overshoulder hits right. Zips cleanly and the fit is exactly the boxy silhouette in the photos.",
    createdAt: "2026-01-16",
    verified: true,
    helpfulVotes: 18,
  },
  {
    productId: "p-010",
    author: "Felix O.",
    rating: 4,
    title: "Great, runs a little big",
    content:
      "Roomy for layering as promised — I sized down to S and it still fits a hoodie underneath comfortably.",
    createdAt: "2026-01-21",
    verified: false,
    helpfulVotes: 12,
  },
  {
    productId: "p-022",
    author: "Ingrid B.",
    rating: 5,
    title: "Buttery soft from day one",
    content:
      "The cashmere is genuinely premium — no pilling after a month of weekly wear. The rib through the body is very flattering.",
    createdAt: "2025-12-30",
    verified: true,
    helpfulVotes: 45,
  },
  {
    productId: "p-022",
    author: "Clara V.",
    rating: 5,
    title: "Quiet luxury personified",
    content:
      "Beautiful colour depth and it sits elegantly open or buttoned. Already ordered a second colour.",
    createdAt: "2026-01-07",
    verified: true,
    helpfulVotes: 26,
  },
  {
    productId: "p-009",
    author: "Matteo L.",
    rating: 5,
    title: "Clean, classic, comfortable",
    content:
      "The leather is soft out of the box and the cupsole doesn't squeak. My go-to white sneaker, full stop.",
    createdAt: "2025-12-24",
    verified: true,
    helpfulVotes: 33,
  },
  {
    productId: "p-015",
    author: "Oliver D.",
    rating: 5,
    title: "Beautiful automatic movement",
    content:
      "Runs within a few seconds a day. The brushed finishing on the case is superb for the price. Great daily wearer.",
    createdAt: "2025-11-20",
    verified: true,
    helpfulVotes: 51,
  },
];

const reviews: ProductReview[] = reviewsSeed.map((r, index) => ({
  ...r,
  id: `r-${index + 1}`,
}));

function paginate<T>(items: T[], page = 1, pageSize = 8): Pagination {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return { page, pageSize, total, totalPages };
}

const byProduct = (productId: string) => reviews.filter((r) => r.productId === productId);

export function getReviewsForProduct(productId: string, page = 1, pageSize = 6): ReviewPage {
  const filtered = byProduct(productId).slice((page - 1) * pageSize, page * pageSize);
  const all = byProduct(productId);
  const average = all.length
    ? all.reduce((sum, r) => sum + r.rating, 0) / all.length
    : 0;
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of all) distribution[r.rating] += 1;

  return {
    reviews: filtered,
    pagination: { ...paginate(all, page, pageSize), page },
    summary: { average: Math.round(average * 10) / 10, total: all.length, distribution },
  };
}

export function allReviews() {
  return reviews;
}