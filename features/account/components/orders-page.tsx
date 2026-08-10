"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrders } from "@/hooks/use-data";
import { useFormatMoney } from "@/hooks/use-format";
import { formatDate } from "@/utils/format";

const statusLabel: Record<string, string> = {
  placed: "Placed",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  returned: "Returned",
};

const statusVariant: Record<string, "neutral" | "success" | "warning" | "info"> = {
  placed: "info",
  confirmed: "warning",
  shipped: "warning",
  delivered: "success",
  cancelled: "neutral",
  returned: "neutral",
};

export function OrdersPage() {
  const { data: orders, isLoading } = useOrders();
  const format = useFormatMoney();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (!orders?.length) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface px-6 py-16 text-center">
        <h1 className="mb-0 font-display !text-2xl !font-semibold text-ink">No orders yet</h1>
        <p className="text-sm text-ink-muted">Your order history will appear here.</p>
        <Button href="/category/new-in" variant="outline" className="mt-1">
          Shop New Arrivals
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-0 font-display !text-3xl !font-semibold !leading-tight text-ink">
          Orders
        </h1>
        <p className="mt-1 text-sm text-ink-muted">{orders.length} orders total</p>
      </div>

      <ul className="space-y-4">
        {orders.map((order) => (
          <li key={order.id} className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex flex-wrap items-center gap-3 border-b border-border bg-muted/40 px-5 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{order.id}</p>
                <p className="text-xs text-ink-muted">
                  Placed {formatDate(order.placedAt)}
                </p>
              </div>
              <Badge variant={statusVariant[order.status] ?? "neutral"}>
                {statusLabel[order.status] ?? order.status}
              </Badge>
              <span className="font-semibold text-ink">{format(order.total.amount)}</span>
              <Button variant="outline" size="sm" href={`/account/orders/${order.id}`}>
                View details
              </Button>
            </div>
            <ul className="divide-y divide-border">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 px-5 py-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image
                      src={item.product.images[0].src}
                      alt={item.product.images[0].alt}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{item.product.name}</p>
                    <p className="text-xs text-ink-muted">
                      {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-ink">
                    {format(item.unitPrice.amount * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}