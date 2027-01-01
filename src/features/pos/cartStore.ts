import { create } from "zustand";

type CartItem = { id: string; count: number };

type CartStore = {
  items: CartItem[];
  setCount: (id: string, count: number) => void;
  clearCart: () => void;
};

function поменятьЗаписи(items: CartItem[], id: string, count: number) {
  if (count === 0) return items.filter((item) => item.id !== id);

  const isInCart = items.some((item) => item.id === id);
  if (!isInCart) return [...items, { id, count }];

  return items.map((item) => {
    if (item.id === id) return { id, count };
    return item;
  });
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  setCount: (id, count) => set((cart) => ({ items: поменятьЗаписи(cart.items, id, count) })),
  clearCart: () => set({ items: [] }),
}));
