"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useOrder } from "@/hooks/use-data";
import { useFormatMoney } from "@/hooks/use-format";
import { formatDate } from "@/utils/format";
import { Truck, MapPin, Download } from "@/components/icons/icons";

const statusLabel: Record<string, string> = {
  placed: "Placed",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  returned: "Returned",
};

export function OrderDetail({ orderId }: { orderId: string }) {
  const { data: order, isLoading } = useOrder(orderId);
  const format = useFormatMoney();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface px-6 py-16 text-center">
        <h1 className="mb-0 font-display !text-2xl !font-semibold text-ink">Order not found</h1>
        <Button href="/account/orders" variant="outline">
          Back to orders
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: "Account", href: "/account" },
          { label: "Orders", href: "/account/orders" },
          { label: order.id },
        ]}
      />

      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">Order</p>
            <h1 className="mb-0 mt-1 font-display !text-2xl !font-semibold text-ink">{order.id}</h1>
            <p className="mt-1 text-sm text-ink-muted">Placed {formatDate(order.placedAt)}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={order.status === "delivered" ? "success" : "info"}>
              {statusLabel[order.status] ?? order.status}
            </Badge>
            <Button variant="outline" size="sm">
              <Download size={14} /> Invoice
            </Button>
          </div>
        </div>

        {order.tracking && (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-md bg-muted/50 px-4 py-3">
            <Truck size={16} className="text-accent" />
            <p className="text-sm text-ink">
              {order.tracking.carrier} ·{" "}
              <span className="font-medium">{order.tracking.number}</span>
            </p>
            <span className="text-xs text-ink-muted">Tracked</span>
          </div>
        )}
      </div>

      <div className="rounded-lg border border-border bg-surface">
        <h2 className="mb-0 border-b border-border px-5 py-4 font-display !text-lg !font-semibold text-ink">
          Items
        </h2>
        <ul className="divide-y divide-border">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 px-5 py-4">
              <Link
                href={`/category/product/${item.product.slug}`}
                className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md bg-muted"
              >
                <Image
                  src={item.product.images[0].src}
                  alt={item.product.images[0].alt}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/category/product/${item.product.slug}`}
                  className="text-sm font-medium text-ink hover:text-accent"
                >
                  {item.product.name}
                </Link>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {item.size} · {item.color} · Qty {item.quantity}
                </p>
              </div>
              <span className="text-sm font-medium text-ink">
                {format(item.unitPrice.amount * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 border-t border-border px-5 py-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-muted">Subtotal</dt>
            <dd className="font-medium text-ink">{format(order.subTotal.amount)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-muted">Shipping</dt>
            <dd className="font-medium text-ink">
              {order.shipping.amount === 0 ? "Free" : format(order.shipping.amount)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-muted">Tax</dt>
            <dd className="font-medium text-ink">{format(order.tax.amount)}</dd>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <dt className="font-semibold text-ink">Total</dt>
            <dd className="font-display !text-lg !font-semibold text-ink">
              {format(order.total.amount)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5">
        <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
        <div>
          <p className="text-sm font-semibold text-ink">Shipping address</p>
          <p className="mt-1 text-sm leading-6 text-ink-muted">
            {order.shippingAddress.firstName} {order.shippingAddress.lastName}
            <br />
            {order.shippingAddress.line1}
            {order.shippingAddress.line2 ? <><br />{order.shippingAddress.line2}</> : null}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
            {order.shippingAddress.zip}
            <br />
            {order.shippingAddress.country}
          </p>
        </div>
      </div>

      <Button variant="outline" href="/account/orders">
        Back to all orders
      </Button>
    </div>
  );
}