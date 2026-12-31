import { create } from "zustand";

type CartItem = { id: string; count: number };

type CartStore = {
  items: CartItem[];
  setCount: (id: string, count: number) => void;
  clearCart: () => void;
};

function changeItems(items: CartItem[], id: string, count: number) {
  if (count === 0) return items.filter((item) => item.id !== id);
  if (items.some((item) => item.id === id)) return items.map((item) => (item.id === id ? { id, count } : item));
  return [...items, { id, count }];
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  setCount: (id, count) => set((cart) => ({ items: changeItems(cart.items, id, count) })),
  clearCart: () => set({ items: [] }),
}));
