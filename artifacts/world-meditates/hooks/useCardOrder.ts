import { useEffect, useState } from "react";

export const DEFAULT_ORDER = [
  "angels", "sos", "world", "connect",
  "freq", "wmatch", "offline", "trauma", "events", "sacred",
  "challenge", "blessings",
];

const STORAGE_KEY = "twm_card_order_v3";

function loadOrder(): string[] {
  try {
    if (typeof window === "undefined") return DEFAULT_ORDER;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ORDER;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === DEFAULT_ORDER.length) {
      return parsed as string[];
    }
  } catch {}
  return DEFAULT_ORDER;
}

export function useCardOrder() {
  const [order, setOrder] = useState<string[]>(DEFAULT_ORDER);

  useEffect(() => {
    setOrder(loadOrder());
  }, []);

  const saveOrder = (newOrder: string[]) => {
    setOrder(newOrder);
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newOrder));
      }
    } catch {}
  };

  const resetOrder = () => {
    setOrder(DEFAULT_ORDER);
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}
  };

  return { order, saveOrder, resetOrder };
}
