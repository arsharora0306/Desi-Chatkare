"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface BagItem {
  readonly id: string;
  readonly name: string;
  readonly gurmukhi?: string;
  readonly quantity: number;
}

interface OrderBagContextValue {
  items: readonly BagItem[];
  isOpen: boolean;
  totalItems: number;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: Omit<BagItem, "quantity">) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeItem: (id: string) => void;
  clearBag: () => void;
}

const OrderBagContext = createContext<OrderBagContextValue | null>(null);

export function OrderBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (item: Omit<BagItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const increment = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)),
    );
  };

  const decrement = (id: string) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearBag = () => setItems([]);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  return (
    <OrderBagContext.Provider
      value={{
        items,
        isOpen,
        totalItems,
        openBag: () => setIsOpen(true),
        closeBag: () => setIsOpen(false),
        addItem,
        increment,
        decrement,
        removeItem,
        clearBag,
      }}
    >
      {children}
    </OrderBagContext.Provider>
  );
}

export function useOrderBag() {
  const ctx = useContext(OrderBagContext);
  if (!ctx) {
    throw new Error("useOrderBag must be used inside OrderBagProvider");
  }
  return ctx;
}
