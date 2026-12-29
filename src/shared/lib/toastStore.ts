import { create } from "zustand";

type Toast = { id: number; title: string; text: string; plus: string };

type ToastStore = {
  toast: Toast | null;
  showToast: (title: string, text: string, plus?: string) => void;
  hideToast: () => void;
};

export const useToastStore = create<ToastStore>((set) => ({
  toast: null,
  showToast: (title, text, plus = "") => set({ toast: { id: Date.now(), title, text, plus } }),
  hideToast: () => set({ toast: null }),
}));
