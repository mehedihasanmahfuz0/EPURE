"use client";

import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { ProductCard } from "@/components/product/product-card";
import { useCartStore } from "@/stores/cart";
import { useCart, useApplyCoupon, useOnSaleProducts } from "@/hooks/use-data";
import { useFormatMoney } from "@/hooks/use-format";
import { Trash, ShieldCheck, Truck, RefreshCw, Lock } from "@/components/icons/icons";

export function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { data, isLoading } = useCart();
  const { mutate: applyCoupon, isPending: couponPending } = useApplyCoupon();
  const format = useFormatMoney();

  const handleCoupon = (code: string) => {
    applyCoupon(code, {
      onSuccess: (res) => {
        if (res.applied) toast.success(res.message);
        else toast.error(res.message);
      },
    });
  };

  if (isLoading && !data) {
    return (
      <Container className="py-12">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="h-64 animate-pulse rounded-lg bg-muted lg:col-span-2" />
          <div className="h-64 animate-pulse rounded-lg bg-muted" />
        </div>
      </Container>
    );
  }

  if (!items.length) {
    return (
      <Container className="py-16">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border-strong bg-surface/50 px-6 py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-ink-muted">
            <ShoppingBagOutline />
          </span>
          <h1 className="mb-0 font-display !text-2xl !font-semibold text-ink">Your bag is empty</h1>
          <p className="max-w-sm text-sm leading-6 text-ink-muted">
            Discover pieces built to last a lifetime of seasons — responsibly made, endlessly wearable.
          </p>
          <Button href="/category/new-in" className="mt-2">
            Shop New Arrivals
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1 className="mb-8 mt-3 font-display !text-3xl !font-semibold !leading-tight text-ink sm:!text-4xl">
        Shopping Bag
      </h1>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
            <AnimatePresence initial={false}>
              {data?.lines.map((line) => (
                <motion.li
                  key={`${line.product.id}-${line.size}-${line.color}`}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-4 p-4 sm:gap-5 sm:p-5"
                >
                  <Link
                    href={`/category/product/${line.product.slug}`}
                    className="relative h-28 w-24 shrink-0 overflow-hidden rounded-md bg-muted"
                  >
                    <Image
                      src={line.product.images[0].src}
                      alt={line.product.images[0].alt}
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/category/product/${line.product.slug}`}
                          className="text-sm font-medium text-ink transition-colors hover:text-accent"
                        >
                          {line.product.name}
                        </Link>
                        <p className="mt-1 text-xs text-ink-muted">
                          {line.size} · {line.color}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-ink-subtle">
                          {line.product.brand}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          removeItem(line.product.id, line.size, line.color);
                          toast.success("Removed from bag");
                        }}
                        aria-label={`Remove ${line.product.name}`}
                        className="text-ink-subtle transition-colors hover:text-error"
                      >
                        <Trash size={17} />
                      </button>
                    </div>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                      <QuantitySelector
                        value={line.quantity}
                        onChange={(q) => updateQuantity(line.product.id, line.size, line.color, q)}
                        size="sm"
                        max={10}
                      />
                      <span className="text-sm font-semibold text-ink">
                        {format(line.lineTotal.amount)}
                        {line.product.compareAtPrice && (
                          <span className="ml-2 text-xs font-normal text-ink-subtle line-through">
                            {format(
                              (line.product.compareAtPrice.amount ?? 0) * line.quantity
                            )}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button href="/category/new-in" variant="outline" size="sm">
              Continue shopping
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink">Subtotal</p>
              <p className="text-sm font-semibold text-ink">
                {data ? format(data.subTotal.amount) : "…"}
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-sm font-medium text-ink">Shipping</p>
              <p className="text-sm text-ink-muted">
                {data?.shipping.amount === 0 ? "Free" : data ? format(data.shipping.amount) : "…"}
              </p>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-sm font-medium text-ink">Estimated tax</p>
              <p className="text-sm text-ink-muted">
                {data ? format(data.tax.amount) : "…"}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <p className="text-base font-semibold text-ink">Total</p>
              <p className="font-display !text-xl !font-semibold text-ink">
                {data ? format(data.total.amount) : "…"}
              </p>
            </div>
            <p className="mt-2 text-xs text-ink-muted">
              Free shipping on orders over $120 —{" "}
              {data && data.subTotal.amount < 120
                ? `${format(120 - data.subTotal.amount)} away`
                : "you've unlocked it"}
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-md bg-muted/60 px-3 py-2.5">
              <input
                id="coupon-input"
                placeholder="Coupon code (try EPURE10)"
                className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleCoupon((event.target as HTMLInputElement).value);
                  }
                }}
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={couponPending}
                onClick={() => {
                  const input = document.getElementById("coupon-input") as HTMLInputElement | null;
                  handleCoupon(input?.value ?? "");
                }}
              >
                Apply
              </Button>
            </div>
            <Button href="/checkout" size="lg" fullWidth className="mt-4">
              <Lock size={15} /> Proceed to Checkout
            </Button>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-muted">
              <ShieldCheck size={14} className="text-success" />
              Secure 256-bit encrypted checkout
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { icon: Truck, label: "Free shipping" },
              { icon: RefreshCw, label: "30-day returns" },
              { icon: ShieldCheck, label: "Secure" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-md border border-border bg-surface py-3 text-xs text-ink-muted"
              >
                <Icon size={16} className="text-accent" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <CartRecommendations />
    </Container>
  );
}

function CartRecommendations() {
  const { data: products, isLoading } = useOnSaleProducts(4);

  if (isLoading || !products?.length) return null;

  return (
    <section aria-label="You may also like" className="mt-12 sm:mt-16">
      <h2 className="mb-6 font-display !text-2xl !font-semibold text-ink sm:!text-3xl">
        You May Also Like
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

function ShoppingBagOutline() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}