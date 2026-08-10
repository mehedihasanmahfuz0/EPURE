"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { Product } from "@/types";
import { cn } from "@/utils/cn";
import { discountPercent } from "@/utils/format";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Price } from "@/components/ui/price";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { ColorSelector } from "@/components/ui/color-selector";
import { SizeSelector } from "@/components/ui/size-selector";
import { useWishlistStore } from "@/stores/wishlist";
import { useCartStore } from "@/stores/cart";
import { Heart, HeartFilled, ShoppingBag } from "@/components/icons/icons";

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

const badgeLabel: Record<string, string> = {
  new: "New",
  sale: "Sale",
  best_seller: "Best Seller",
  limited: "Limited",
};

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const [quickView, setQuickView] = useState(false);
  const [size, setSize] = useState<string | undefined>();
  const [color, setColor] = useState<string | undefined>();
  const wishlist = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addItem = useCartStore((s) => s.addItem);
  const isWishlisted = wishlist.includes(product.id);
  const discount = discountPercent(product.price.amount, product.compareAtPrice?.amount);
  const soldOut = product.availability === "out_of_stock";

  const handleAdd = () => {
    addItem({ productId: product.id, size: size ?? product.sizes[0], color: color ?? product.colors[0] });
    toast.success(`${product.name} added to your bag`);
    setQuickView(false);
  };

  return (
    <>
      <motion.article
        className={cn("group relative flex flex-col", className)}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <Link href={`/category/product/${product.slug}`} aria-label={product.name}>
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              priority={priority}
              loading={priority ? undefined : "lazy"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </Link>

          {product.badge && (
            <Badge
              variant={product.badge as "new"}
              className="absolute left-3 top-3 shadow-sm"
            >
              {badgeLabel[product.badge]}
            </Badge>
          )}
          {discount && (
            <Badge variant="sale" className="absolute right-3 top-3 shadow-sm">
              -{discount}%
            </Badge>
          )}

          <button
            type="button"
            onClick={() => {
              toggleWishlist(product.id);
              toast.success(
                isWishlisted ? "Removed from wishlist" : "Added to wishlist"
              );
            }}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={cn(
              "absolute right-3 top-12 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/90 text-ink shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-110",
              isWishlisted ? "text-error" : "text-ink hover:text-error"
            )}
          >
            {isWishlisted ? <HeartFilled size={16} /> : <Heart size={16} />}
          </button>

          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Button
              variant="primary"
              size="sm"
              fullWidth
              onClick={() => (soldOut ? undefined : setQuickView(true))}
              disabled={soldOut}
            >
              {soldOut ? "Sold Out" : "Quick View"}
            </Button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1.5 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-widest text-ink-subtle">
              {product.brand}
            </span>
            <Rating value={product.rating} count={product.reviewCount} />
          </div>
          <Link
            href={`/category/product/${product.slug}`}
            className="text-sm font-medium leading-snug text-ink transition-colors hover:text-accent"
          >
            {product.name}
          </Link>
          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
          <div className="mt-1 flex items-center gap-1.5" aria-label="Available colors">
            {product.colors.slice(0, 4).map((colorHex) => (
              <span
                key={colorHex}
                className="h-3.5 w-3.5 rounded-full border border-border-strong"
                style={{ backgroundColor: colorHex }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </motion.article>

      <Modal
        open={quickView}
        onClose={() => setQuickView(false)}
        className="max-w-3xl"
        labelledBy="quick-view-title"
      >
        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-l-lg bg-muted">
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-widest text-ink-subtle">
                {product.brand}
              </span>
              <Rating value={product.rating} count={product.reviewCount} />
            </div>
            <h2 id="quick-view-title" className="font-display !text-2xl !font-semibold text-ink">
              {product.name}
            </h2>
            <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
            <p className="text-sm leading-6 text-ink-muted">{product.description}</p>

            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                Color
              </span>
              <ColorSelector
                colors={product.colors}
                selected={color}
                onSelect={setColor}
                className="mt-2"
              />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                Size
              </span>
              <SizeSelector
                sizes={product.sizes}
                selected={size}
                onSelect={setSize}
                className="mt-2"
              />
            </div>

            <div className="mt-auto flex items-center gap-3">
              <Button fullWidth onClick={handleAdd}>
                <ShoppingBag size={16} /> Add to Bag
              </Button>
              <Button
                variant="ghost"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                {wishlist.includes(product.id) ? <HeartFilled className="text-error" size={18} /> : <Heart size={18} />}
              </Button>
            </div>
            <Link
              href={`/category/product/${product.slug}`}
              onClick={() => setQuickView(false)}
              className="text-center text-sm font-medium text-accent hover:underline"
            >
              View full details
            </Link>
          </div>
        </div>
      </Modal>
    </>
  );
}