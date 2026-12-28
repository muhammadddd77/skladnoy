import { create } from "zustand";
import type { Tokens, User } from "../api/types";

type UserStore = {
  user: User | null;
  setUser: (user: User) => void;
};

const savedUser = localStorage.getItem("user");

export const useUserStore = create<UserStore>((set) => ({
  user: savedUser ? JSON.parse(savedUser) : null,

  setUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },
}));

export function saveTokens(tokens: Tokens) {
  localStorage.setItem("accessToken", tokens.accessToken);
  localStorage.setItem("refreshToken", tokens.refreshToken);
}

export function clearUser() {
  localStorage.removeItem("user");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  window.location.href = "/login";
}
