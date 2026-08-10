import type { Metadata } from "next";
import { OrderDetail } from "@/features/account/components/order-detail";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Order Details",
  description: "View the details of your ÉPURE order.",
};

export default async function OrderDetailRoutePage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  return <OrderDetail orderId={id} />;
}