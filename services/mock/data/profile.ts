import type { Address, Profile, OrderStatus } from "@/types";
import { products } from "./products";

export const profile: Profile = {
  id: "usr-1",
  firstName: "Adrian",
  lastName: "Moreau",
  email: "adrian.moreau@example.com",
  phone: "+1 415 555 0132",
  joinedAt: "2024-05-11",
};

export const addresses: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    firstName: "Adrian",
    lastName: "Moreau",
    line1: "18 Lombard Street",
    line2: "Apt 4B",
    city: "San Francisco",
    state: "CA",
    zip: "94111",
    country: "United States",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Studio",
    firstName: "Adrian",
    lastName: "Moreau",
    line1: "200 Mission Street",
    city: "San Francisco",
    state: "CA",
    zip: "94105",
    country: "United States",
    isDefault: false,
  },
];

const orderStatuses: OrderStatus[] = ["placed", "confirmed", "shipped", "delivered"];

export const orders = [0, 1, 2].map((idx) => {
  const useProduct = (index: number) => products[index % products.length];
  const items = [0, 1].map((n) => {
    const product = useProduct(idx + n);
    const quantity = (idx % 2) + 1;
    return {
      id: `oi-${idx}-${n}`,
      product,
      size: product.sizes[Math.min(1, product.sizes.length - 1)],
      color: product.colors[0],
      quantity,
      unitPrice: product.price,
    };
  });
  const subTotal = items.reduce((sum, i) => sum + i.unitPrice.amount * i.quantity, 0);
  const shipping = subTotal > 120 ? 0 : 12;
  const tax = Math.round(subTotal * 0.08);
  const placed = new Date(Date.now() - (idx + 1) * 1000 * 60 * 60 * 24 * 14);
  return {
    id: `EP-${(idx + 1042) * 7}45`,
    placedAt: placed.toISOString().slice(0, 10),
    status: orderStatuses[Math.min(idx, orderStatuses.length - 1)],
    items,
    subTotal: { amount: subTotal, currency: "USD" as const },
    shipping: { amount: shipping, currency: "USD" as const },
    tax: { amount: tax, currency: "USD" as const },
    total: { amount: subTotal + shipping + tax, currency: "USD" as const },
    shippingAddress: addresses[0],
    tracking: idx === 1 ? { carrier: "DHL Express", number: `JM${9000000000 + idx}` } : undefined,
  };
}).reverse();