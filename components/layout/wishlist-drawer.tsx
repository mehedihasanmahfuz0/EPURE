"use client";

import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/stores/wishlist";
import { useUiStore } from "@/stores/ui";
import { useCartStore } from "@/stores/cart";
import { productService } from "@/services/product.service";
import { useEffect, useState } from "react";
import type { Product } from "@/types";

export function WishlistDrawer() {
  const isOpen = useUiStore((s) => s.wishlistOpen);
  const setOpen = useUiStore((s) => s.setWishlistOpen);
  const ids = useWishlistStore((s) => s.ids);
  const remove = useWishlistStore((s) => s.remove);
  const addItem = useCartStore((s) => s.addItem);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (isOpen && ids.length) {
      productService.getProductsByIds(ids).then(setProducts);
    }
  }, [isOpen, ids]);

  return (
    <Drawer open={isOpen} onClose={() => setOpen(false)} side="right" title="Wishlist">
      <div className="flex flex-1 flex-col overflow-hidden">
        {products.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-lg font-medium text-ink">Nothing saved yet</p>
            <p className="text-sm text-ink-muted">Tap the heart on any product to keep it here.</p>
            <Button href="/category/new-in" onClick={() => setOpen(false)}>
              Discover Products
            </Button>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
            {products.map((product) => (
              <li key={product.id} className="flex gap-4 py-4">
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={product.images[0].src}
                    alt={product.images[0].alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <Link
                    href={`/category/product/${product.slug}`}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-ink hover:underline hover:text-accent"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-ink-muted">{product.brand}</p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-sm font-medium text-ink">
                      ${product.price.amount.toFixed(0)}
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => {
                          addItem({ productId: product.id, size: product.sizes[0], color: product.colors[0] });
                          toast.success(`${product.name} added to bag`);
                          remove(product.id);
                        }}
                      >
                        Add to Bag
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => remove(product.id)} aria-label="Remove from wishlist">
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Drawer>
  );
}