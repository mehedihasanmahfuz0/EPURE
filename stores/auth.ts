import { create } from "zustand";
import type { AuthUser } from "@/types";

const initialAuth: AuthUser = {
  token: "",
  isAuthenticated: false,
  email: undefined,
};

interface AuthState {
  user: AuthUser;
  signIn: (email: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: initialAuth,
  signIn: (email) => set({ user: { token: "demo-token", isAuthenticated: true, email } }),
  signOut: () => set({ user: initialAuth }),
}));