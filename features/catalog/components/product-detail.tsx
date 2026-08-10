"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import type { Product } from "@/types";
import { cn } from "@/utils/cn";
import { discountPercent, formatDate } from "@/utils/format";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Price } from "@/components/ui/price";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { ColorSelector } from "@/components/ui/color-selector";
import { SizeSelector } from "@/components/ui/size-selector";
import { Accordion } from "@/components/ui/accordion";
import { ProductCard } from "@/components/product/product-card";
import { RecentlyViewedSection } from "@/features/catalog/components/recently-viewed-section";
import { Carousel } from "@/components/ui/carousel";
import { useWishlistStore } from "@/stores/wishlist";
import { useCartStore } from "@/stores/cart";
import { useRelatedProducts, useReviews, useAddReview } from "@/hooks/use-data";
import {
  Heart,
  HeartFilled,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  Check,
  Star,
  StarOutline,
} from "@/components/icons/icons";

const RECENTLY_VIEWED_KEY = "epure-recently-viewed";

const badgeLabel: Record<string, string> = {
  new: "New",
  sale: "Sale",
  best_seller: "Best Seller",
  limited: "Limited",
};

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | undefined>();
  const [color, setColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    try {
      const current = JSON.parse(window.localStorage.getItem(RECENTLY_VIEWED_KEY) ?? "[]");
      const next = [product.id, ...(Array.isArray(current) ? current : [])].filter(
        (id, index, arr) => typeof id === "string" && arr.indexOf(id) === index
      ).slice(0, 12);
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }, [product.id]);

  useEffect(() => {
    const buyBox = document.getElementById("pdp-buy-box");
    const onScroll = () => {
      if (!buyBox) return;
      const h = Math.max(document.documentElement.clientHeight, window.innerHeight);
      const bottom = buyBox.getBoundingClientRect().bottom;
      setSticky(bottom < h * 0.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const addItem = useCartStore((s) => s.addItem);
  const wishlist = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = wishlist.includes(product.id);
  const soldOut = product.availability === "out_of_stock";
  const discount = discountPercent(product.price.amount, product.compareAtPrice?.amount);

  const { data: related, isLoading: relatedLoading } = useRelatedProducts(product.id);
  const { data: reviewsData, isLoading: reviewsLoading } = useReviews(product.id, reviewPage);

  const handleAddToBag = () => {
    addItem(
      { productId: product.id, size: size ?? product.sizes[0], color: color ?? product.colors[0] },
      quantity
    );
    toast.success(`${product.name} added to your bag`);
  };

  const handleBuyNow = () => {
    addItem(
      { productId: product.id, size: size ?? product.sizes[0], color: color ?? product.colors[0] },
      quantity
    );
    toast.success("Proceeding to checkout");
  };

  return (
    <div className="space-y-10 sm:space-y-14">
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-3">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-muted">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={product.images[activeImage].src}
                  alt={product.images[activeImage].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            {product.badge && (
              <Badge variant={product.badge as "new"} className="absolute left-4 top-4 shadow-sm">
                {badgeLabel[product.badge]}
              </Badge>
            )}
            {discount && (
              <Badge variant="sale" className="absolute left-4 top-12 shadow-sm">
                -{discount}%
              </Badge>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={cn(
                    "relative aspect-square w-20 overflow-hidden rounded-md border transition-all duration-300",
                    activeImage === index
                      ? "border-accent ring-2 ring-accent/30"
                      : "border-border hover:border-accent/50"
                  )}
                >
                  <Image src={image.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div id="pdp-buy-box" className="flex flex-col gap-5">
          <div>
            <div className="flex items-center justify-between">
              <Link
                href="/category/luxury"
                className="text-xs font-medium uppercase tracking-widest text-ink-subtle transition-colors hover:text-accent"
              >
                {product.brand}
              </Link>
              <Rating value={product.rating} count={product.reviewCount} />
            </div>
            <h1 className="mb-0 mt-2 font-display !text-3xl !font-semibold !leading-tight text-ink sm:!text-4xl">
              {product.name}
            </h1>
          </div>

          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">Free shipping</Badge>
            <Badge variant="neutral">
              {product.availability === "in_stock" && "In stock"}
              {product.availability === "low_stock" && "Low stock — order soon"}
              {product.availability === "pre_order" && "Pre-order"}
              {product.availability === "out_of_stock" && "Sold out"}
            </Badge>
          </div>

          <p className="text-sm leading-7 text-ink-muted">{product.description}</p>

          <div className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                  Colour
                </span>
                <span className="text-xs text-ink-muted">
                  {color ? colorLabel(color) : "Select"}
                </span>
              </div>
              <ColorSelector colors={product.colors} selected={color} onSelect={setColor} />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                  Size
                </span>
                <button type="button" className="text-xs font-medium text-accent hover:underline">
                  Size guide
                </button>
              </div>
              <SizeSelector sizes={product.sizes} selected={size} onSelect={setSize} />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <QuantitySelector value={quantity} onChange={setQuantity} max={10} label={`quantity of ${product.name}`} />
              <div className="flex flex-1 gap-2">
                <Button size="lg" fullWidth onClick={handleAddToBag} disabled={soldOut}>
                  <ShoppingBag size={16} /> Add to Bag
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  className="border border-border"
                >
                  {isWishlisted ? <HeartFilled className="text-error" size={18} /> : <Heart size={18} />}
                </Button>
              </div>
            </div>

            <Button variant="outline" size="lg" fullWidth onClick={handleBuyNow} disabled={soldOut}>
              Buy It Now
            </Button>

            {!size && !soldOut && (
              <p className="text-center text-xs text-ink-muted">
                A default size ({product.sizes[0]}) will be selected if you don&apos;t choose one.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-3">
            {[
              { icon: Truck, title: "Free shipping", body: "On orders over $100" },
              { icon: RefreshCw, title: "30-day returns", body: "No questions asked" },
              { icon: ShieldCheck, title: "Secure checkout", body: "256-bit encrypted" },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Icon size={16} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">{title}</p>
                  <p className="text-xs text-ink-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Accordion
            defaultOpenId="description"
            items={[
              {
                id: "description",
                title: "Description",
                content: (
                  <div className="space-y-4 text-sm leading-7 text-ink-muted">
                    <p>{product.description}</p>
                    {product.details?.length ? (
                      <ul className="space-y-2">
                        {product.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ),
              },
              {
                id: "details",
                title: "Details & Care",
                content: (
                  <div className="space-y-3 text-sm leading-7 text-ink-muted">
                    <div className="flex justify-between border-b border-border py-2">
                      <span>Brand</span>
                      <span className="font-medium text-ink">{product.brand}</span>
                    </div>
                    <div className="flex justify-between border-b border-border py-2">
                      <span>Availability</span>
                      <span className="font-medium capitalize text-ink">
                        {product.availability.replace("_", " ")}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-border py-2">
                      <span>Tags</span>
                      <span className="font-medium capitalize text-ink">{product.tags.join(", ")}</span>
                    </div>
                    <p>Cold hand wash, dry flat. Made responsibly with traceable materials.</p>
                  </div>
                ),
              },
              {
                id: "shipping",
                title: "Shipping & Returns",
                content: (
                  <div className="space-y-3 text-sm leading-7 text-ink-muted">
                    <p>
                      Free standard shipping on all orders over $100. Express delivery available at
                      checkout. Estimated delivery: 3–5 business days.
                    </p>
                    <p>
                      Returns are free within 30 days of delivery. Items must be unworn with tags
                      attached. Pre-orders ship on the date shown at checkout.
                    </p>
                  </div>
                ),
              },
            ]}
          />
        </div>

        <div className="lg:col-span-2">
          <h2 className="mb-4 font-display !text-xl !font-semibold text-ink">Reviews</h2>
          {reviewsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : reviewsData ? (
            <div className="space-y-5">
              <div className="flex items-center gap-4 rounded-lg border border-border bg-surface p-4">
                <div className="text-center">
                  <p className="font-display !text-4xl !font-semibold text-ink">
                    {reviewsData.summary.average.toFixed(1)}
                  </p>
                  <Rating value={reviewsData.summary.average} size="sm" />
                  <p className="mt-1 text-xs text-ink-muted">
                    {reviewsData.summary.total} reviews
                  </p>
                </div>
                <div className="flex-1 space-y-1">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = reviewsData.summary.distribution[star] ?? 0;
                    const pct = reviewsData.summary.total
                      ? (count / reviewsData.summary.total) * 100
                      : 0;
                    return (
                      <div key={star} className="flex items-center gap-2 text-xs text-ink-muted">
                        <span className="flex w-8 items-center gap-0.5">
                          {star} <Star size={10} className="text-amber-500" />
                        </span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-full rounded-full bg-accent"
                          />
                        </div>
                        <span className="w-8 text-right tabular-nums">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Button variant="outline" size="sm" fullWidth onClick={() => setReviewOpen((o) => !o)}>
                Write a review
              </Button>

              {reviewOpen && <ReviewForm productId={product.id} />}

              <div className="space-y-4">
                {reviewsData.reviews.length === 0 && (
                  <p className="text-sm text-ink-muted">No reviews yet — be the first.</p>
                )}
                {reviewsData.reviews.map((review) => (
                  <article key={review.id} className="rounded-lg border border-border bg-surface p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                          {review.author.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink">{review.author}</p>
                          <div className="flex items-center gap-1.5">
                            <Rating value={review.rating} size="sm" />
                            {review.verified && (
                              <span className="inline-flex items-center gap-1 text-[11px] text-success">
                                <Check size={10} strokeWidth={3} /> Verified
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <time className="text-xs text-ink-muted" dateTime={review.createdAt}>
                        {formatDate(review.createdAt)}
                      </time>
                    </div>
                    <h3 className="mb-0 mt-3 !text-sm !font-semibold text-ink">{review.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-muted">{review.content}</p>
                    <p className="mt-3 text-xs text-ink-muted">
                      {review.helpfulVotes} found this helpful
                    </p>
                  </article>
                ))}
              </div>

              {reviewsData.pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={reviewPage <= 1}
                    onClick={() => setReviewPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <span className="px-2 text-sm text-ink-muted">
                    {reviewsData.pagination.page} / {reviewsData.pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={reviewPage >= reviewsData.pagination.totalPages}
                    onClick={() => setReviewPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div>
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="mb-0 font-display !text-2xl !font-semibold text-ink sm:!text-3xl">
            How to Complete the Look
          </h2>
        </div>
        {relatedLoading ? (
          <Carousel ariaLabel="Related products" slideClassName="w-full sm:w-[48%] lg:w-[23%]">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-muted" />
            ))}
          </Carousel>
        ) : (
          <Carousel
            ariaLabel="Related products"
            slideClassName="w-full sm:w-[48%] lg:w-[23%]"
          >
            {related?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Carousel>
        )}
      </div>

      <RecentlyViewedSection currentProductId={product.id} />

      <AnimatePresence>
        {sticky && !soldOut && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md"
          >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm bg-muted">
                  <Image
                    src={product.images[0].src}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{product.name}</p>
                  <p className="text-xs text-ink-muted">
                    {size ? size : `Default size ${product.sizes[0]}`} ·{" "}
                    <Price price={product.price} size="sm" />
                  </p>
                </div>
              </div>
              <Button size="sm" onClick={handleAddToBag} className="shrink-0">
                <ShoppingBag size={15} /> Add to Bag
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function colorLabel(hex: string): string {
  const map: Record<string, string> = {
    "#1f1d1a": "Black",
    "#f4f4f4": "White",
    "#d9cfc0": "Beige",
    "#3d5b8a": "Blue",
    "#8c5a3c": "Brown",
    "#b34a41": "Red",
    "#59652e": "Olive",
  };
  return map[hex.toLowerCase()] ?? hex;
}

function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const addReview = useAddReview();

  const submit = () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Please add a title and your review");
      return;
    }
    addReview.mutate(
      {
        productId,
        rating,
        title: title.trim(),
        content: content.trim(),
        author: "Verified Customer",
      },
      {
        onSuccess: () => {
          toast.success("Thank you! Your review has been submitted.");
          setTitle("");
          setContent("");
          setRating(5);
        },
        onError: () => toast.error("Something went wrong. Please try again."),
      }
    );
  };

  return (
    <form
      className="space-y-4 rounded-lg border border-border bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
          Your rating
        </span>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(star)}
              className="text-amber-500 transition-transform hover:scale-125"
            >
              {star <= (hoverRating || rating) ? <Star size={22} /> : <StarOutline size={22} />}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="review-title" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink-subtle">
          Title
        </label>
        <input
          id="review-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Share what you love about this piece"
          className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      </div>
      <div>
        <label htmlFor="review-content" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink-subtle">
          Review
        </label>
        <textarea
          id="review-content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={4}
          placeholder="Fit, fabric, how you styled it…"
          className="w-full resize-none rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      </div>
      <Button type="submit" size="sm" fullWidth disabled={addReview.isPending}>
        {addReview.isPending ? "Submitting…" : "Submit review"}
      </Button>
    </form>
  );
}