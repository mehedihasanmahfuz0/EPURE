"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Price } from "@/components/ui/price";
import { useWishlistStore } from "@/stores/wishlist";
import { useCartStore } from "@/stores/cart";
import { useProducts } from "@/hooks/use-data";
import { discountPercent } from "@/utils/format";
import { HeartFilled, Share, ShoppingBag, Trash } from "@/components/icons/icons";

export function WishlistPage() {
  const ids = useWishlistStore((s) => s.ids);
  const remove = useWishlistStore((s) => s.remove);
  const clear = useWishlistStore((s) => s.clear);
  const addItem = useCartStore((s) => s.addItem);
  const { data } = useProducts({}, 1, 100);

  const wishlisted = (data?.data ?? []).filter((p) => ids.includes(p.id));
  const soldOut = (p: { availability: string }) => p.availability === "out_of_stock";

  if (!ids.length) {
    return (
      <Container className="py-16">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border-strong bg-surface/50 px-6 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-error">
            <HeartFilled size={26} />
          </span>
          <h1 className="mb-0 font-display !text-2xl !font-semibold text-ink">Your wishlist is empty</h1>
          <p className="max-w-sm text-sm leading-6 text-ink-muted">
            Tap the heart on any piece to save it here for later.
          </p>
          <Button href="/category/new-in" className="mt-2">
            Discover New Arrivals
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <div className="mb-6 mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="mb-0 font-display !text-3xl !font-semibold !leading-tight text-ink sm:!text-4xl">
          Wishlist
          <span className="ml-3 align-middle text-sm font-normal text-ink-muted">
            {wishlisted.length} {wishlisted.length === 1 ? "item" : "items"}
          </span>
        </h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              const url = `${window.location.origin}/wishlist`;
              try {
                await navigator.clipboard.writeText(
                  `${url} — ${wishlisted.map((p) => p.name).join(", ")}`
                );
                toast.success("Wishlist link copied to clipboard");
              } catch {
                toast.error("Could not copy wishlist link");
              }
            }}
          >
            <Share size={14} /> Share wishlist
          </Button>
          <Button variant="ghost" size="sm" onClick={() => { clear(); toast.success("Wishlist cleared"); }}>
            Clear all
          </Button>
        </div>
      </div>

      {wishlisted.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border-strong bg-surface/50 px-6 py-16 text-center">
          <p className="text-sm text-ink-muted">Your saved pieces are loading…</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {wishlisted.map((product) => {
              const discount = discountPercent(product.price.amount, product.compareAtPrice?.amount);
              return (
                <motion.li
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface transition-shadow hover:shadow-card"
                >
                  <Link
                    href={`/category/product/${product.slug}`}
                    className="relative block aspect-[4/5] overflow-hidden bg-muted"
                  >
                    <Image
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {discount && (
                      <Badge variant="sale" className="absolute left-3 top-3 shadow-sm">
                        -{discount}%
                      </Badge>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium uppercase tracking-widest text-ink-subtle">
                        {product.brand}
                      </span>
                      <button
                        type="button"
                        onClick={() => { remove(product.id); toast.success("Removed from wishlist"); }}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-ink-subtle transition-colors hover:text-error"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                    <Link
                      href={`/category/product/${product.slug}`}
                      className="text-sm font-medium leading-snug text-ink hover:text-accent"
                    >
                      {product.name}
                    </Link>
                    <Rating value={product.rating} count={product.reviewCount} />
                    <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
                    <div className="mt-3 flex gap-2 pt-1">
                      <Button
                        size="sm"
                        fullWidth
                        disabled={soldOut(product)}
                        onClick={() => {
                          addItem({ productId: product.id, size: product.sizes[0], color: product.colors[0] });
                          toast.success(`${product.name} added to your bag`);
                        }}
                      >
                        <ShoppingBag size={14} /> {soldOut(product) ? "Sold Out" : "Add to Bag"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        href={`/category/product/${product.slug}`}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </Container>
  );
}