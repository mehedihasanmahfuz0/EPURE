import type { Order } from "@/types";
import { mockFetch } from "./mock/client";
import { orders as seedOrders } from "./mock/data/profile";

export const orderService = {
  async getOrders(): Promise<Order[]> {
    return mockFetch(() => seedOrders);
  },

  async getOrderById(id: string): Promise<Order | null> {
    return mockFetch(() => seedOrders.find((o) => o.id === id) ?? null);
  },

  async trackOrder(id: string): Promise<Order["tracking"] | null> {
    return mockFetch(() => seedOrders.find((o) => o.id === id)?.tracking ?? null);
  },

  async placeOrder(order: Omit<Order, "id" | "placedAt" | "status">): Promise<Order> {
    return mockFetch(() => {
      const placed: Order = {
        ...order,
        id: `EP-${Math.floor(100000 + Math.random() * 899999)}`,
        placedAt: new Date().toISOString().slice(0, 10),
        status: "placed",
      };
      return placed;
    }, 500);
  },
};