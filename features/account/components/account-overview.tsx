"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useProfile, useOrders } from "@/hooks/use-data";
import { useAuthStore } from "@/stores/auth";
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

export function AccountOverview() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: orders, isLoading: ordersLoading } = useOrders();
  const user = useAuthStore((s) => s.user);
  const format = useFormatMoney();

  if (profileLoading || ordersLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-lg" />
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    );
  }

  if (!user.isAuthenticated) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-surface px-6 py-16 text-center">
        <h1 className="mb-0 font-display !text-2xl !font-semibold text-ink">Welcome to your account</h1>
        <p className="max-w-sm text-sm leading-6 text-ink-muted">
          Sign in to view your orders, addresses and saved pieces.
        </p>
        <Button href="/" variant="outline" className="mt-1">
          Back to shop
        </Button>
      </div>
    );
  }

  const recentOrders = (orders ?? []).slice(0, 3);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-border bg-surface p-6">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">Welcome back</p>
        <h1 className="mb-0 mt-2 font-display !text-3xl !font-semibold !leading-tight text-ink">
          {profile ? `${profile.firstName} ${profile.lastName}` : "There"}
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Member since {profile ? formatDate(profile.joinedAt) : "—"} · {profile?.email}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md bg-muted/50 p-4">
            <p className="text-2xl font-semibold text-ink">{orders?.length ?? 0}</p>
            <p className="text-xs text-ink-muted">Total orders</p>
          </div>
          <div className="rounded-md bg-muted/50 p-4">
            <p className="text-2xl font-semibold text-ink">
              {orders?.filter((o) => o.status === "shipped").length ?? 0}
            </p>
            <p className="text-xs text-ink-muted">In transit</p>
          </div>
          <div className="rounded-md bg-muted/50 p-4">
            <p className="text-2xl font-semibold text-ink">
              {orders?.filter((o) => o.status === "placed").length ?? 0}
            </p>
            <p className="text-xs text-ink-muted">Awaiting confirmation</p>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-surface p-6">
        <div className="flex items-center justify-between">
          <h2 className="mb-0 font-display !text-xl !font-semibold text-ink">Recent orders</h2>
          <Button variant="ghost" size="sm" href="/account/orders">
            View all
          </Button>
        </div>

        {recentOrders.length === 0 ? (
          <p className="mt-4 text-sm text-ink-muted">No orders yet — your next favourite piece awaits.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {recentOrders.map((order) => (
              <li key={order.id} className="flex flex-wrap items-center gap-4 rounded-md border border-border p-4">
                <div className="flex -space-x-3">
                  {order.items.slice(0, 3).map((item) => (
                    <span key={item.id} className="relative h-12 w-10 overflow-hidden rounded-md border-2 border-surface bg-muted">
                      <Image src={item.product.images[0].src} alt="" fill sizes="40px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{order.id}</p>
                  <p className="text-xs text-ink-muted">
                    {order.items.reduce((sum, i) => sum + i.quantity, 0)} items · {formatDate(order.placedAt)}
                  </p>
                </div>
                <Badge>{statusLabel[order.status] ?? order.status}</Badge>
                <span className="font-medium text-ink">{format(order.total.amount)}</span>
                <Button variant="outline" size="sm" href={`/account/orders/${order.id}`}>
                  Details
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {profile && (
        <section className="rounded-lg border border-border bg-surface p-6">
          <h2 className="mb-0 font-display !text-xl !font-semibold text-ink">Profile</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-ink-muted">Name</dt>
              <dd className="font-medium text-ink">{profile.firstName} {profile.lastName}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Email</dt>
              <dd className="font-medium text-ink">{profile.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Phone</dt>
              <dd className="font-medium text-ink">{profile.phone ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Member since</dt>
              <dd className="font-medium text-ink">{formatDate(profile.joinedAt)}</dd>
            </div>
          </dl>
          <Button variant="outline" size="sm" href="/account/profile" className="mt-5">
            Edit profile
          </Button>
        </section>
      )}
    </div>
  );
}