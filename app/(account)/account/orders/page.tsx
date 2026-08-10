import type { Metadata } from "next";
import { OrdersPage } from "@/features/account/components/orders-page";

export const metadata: Metadata = {
  title: "Orders",
  description: "Your ÉPURE order history.",
};

export default function OrdersRoutePage() {
  return <OrdersPage />;
}