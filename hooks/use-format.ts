"use client";

import { useCallback } from "react";
import { useUiStore } from "@/stores/ui";
import { formatMoney } from "@/utils/format";

export function useFormatMoney() {
  const currency = useUiStore((s) => s.currency);
  return useCallback((amount: number) => formatMoney(amount, currency), [currency]);
}