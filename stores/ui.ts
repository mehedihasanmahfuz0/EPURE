import { create } from "zustand";

interface UiState {
  mobileNavOpen: boolean;
  searchOpen: boolean;
  wishlistOpen: boolean;
  currency: string;
  language: string;
  setMobileNavOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setCurrency: (currency: string) => void;
  setLanguage: (language: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  mobileNavOpen: false,
  searchOpen: false,
  wishlistOpen: false,
  currency: "USD",
  language: "EN",
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setWishlistOpen: (wishlistOpen) => set({ wishlistOpen }),
  setCurrency: (currency) => set({ currency }),
  setLanguage: (language) => set({ language }),
}));