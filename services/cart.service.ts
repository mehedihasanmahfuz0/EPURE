import type { CartItem, CartLine, CartPayload, Money, Product } from "@/types";
import { mockFetch } from "./mock/client";
import { productService } from "./product.service";

const FREE_SHIPPING_THRESHOLD = 120;
const SHIPPING_FLAT = 12;
const TAX_RATE = 0.08;

function money(amount: number): Money {
  return { amount: Math.round(amount * 100) / 100, currency: "USD" };
}

export const cartService = {
  async getCart(items: CartItem[]): Promise<CartPayload> {
    const ids = Array.from(new Set(items.map((i) => i.productId)));
    const products = (await productService.getProductsByIds(ids)) as Product[];

    const lines: CartLine[] = items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const unit = product.price.amount;
        return {
          product,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          lineTotal: money(unit * item.quantity),
        };
      })
      .filter((l): l is CartLine => l !== null);

    const subTotal = lines.reduce((sum, l) => sum + l.lineTotal.amount, 0);
    const shipping = subTotal === 0 || subTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
    const tax = Math.round(subTotal * TAX_RATE * 100) / 100;
    const total = subTotal + shipping + tax;

    return mockFetch(() => ({
      items: items.map((i) => ({ ...i })),
      subTotal: money(subTotal),
      shipping: money(shipping),
      tax: money(tax),
      total: money(total),
      lines,
      coupon: undefined,
    }));
  },

  async applyCoupon(code: string): Promise<{ applied: boolean; discountPercent: number; message: string }> {
    const valid = /^EPURE\d{2}$/i.test(code);
    return mockFetch(
      () =>
        valid
          ? { applied: true, discountPercent: 10, message: `Coupon ${code.toUpperCase()} applied` }
          : { applied: false, discountPercent: 0, message: "That coupon code isn't valid." },
      300
    );
  },
};