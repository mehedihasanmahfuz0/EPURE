"use client";

import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { useCartStore } from "@/stores/cart";
import { useCart } from "@/hooks/use-data";
import { useFormatMoney } from "@/hooks/use-format";
import { Trash } from "@/components/icons/icons";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const setOpen = useCartStore((s) => s.setOpen);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { data, isLoading } = useCart();
  const format = useFormatMoney();

  return (
    <Drawer open={isOpen} onClose={() => setOpen(false)} side="right" title="Shopping Bag">
      <div className="flex flex-1 flex-col overflow-hidden">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-lg font-medium text-ink">Your bag is empty</p>
            <p className="text-sm text-ink-muted">
              Discover pieces built to last a lifetime of seasons.
            </p>
            <Button href="/category/new-in" onClick={() => setOpen(false)}>
              Shop New Arrivals
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {data?.lines?.map((line) => (
                <li key={`${line.product.id}-${line.size}-${line.color}`} className="flex gap-4 py-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={line.product.images[0].src}
                      alt={line.product.images[0].alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/category/product/${line.product.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-ink hover:text-accent"
                      >
                        {line.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          removeItem(line.product.id, line.size, line.color);
                          toast.success("Removed from bag");
                        }}
                        aria-label={`Remove ${line.product.name}`}
                        className="text-ink-subtle transition-colors hover:text-error"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {line.size} · <span style={{ color: line.color }}>●</span> {line.color}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantitySelector
                        value={line.quantity}
                        onChange={(q) => updateQuantity(line.product.id, line.size, line.color, q)}
                        size="sm"
                      />
                      <span className="text-sm font-medium text-ink">
                        {format(line.lineTotal.amount)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border bg-surface px-5 py-4">
              <div className="flex items-center justify-between text-sm text-ink-muted">
                <span>Subtotal</span>
                <span className="font-medium text-ink">
                  {data ? format(data.subTotal.amount) : isLoading ? "…" : "$0"}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Shipping and tax calculated at checkout. Free shipping over $120.
              </p>
              <Button href="/cart" fullWidth className="mt-4" onClick={() => setOpen(false)}>
                View Full Bag
              </Button>
            </div>
          </>
        )}
      </div>
    </Drawer>
  );
}