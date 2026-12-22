"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItemConfiguration {
  size: string;
  paperGsm: string;
  paperType: string;
  printingSides: "single" | "double";
  colorMode: string;
  finishes: string[];
  customWidthMm?: number;
  customHeightMm?: number;
}

export interface CartItem {
  id: string;
  productSlug: string;
  productName: string;
  categoryName: string;
  quantity: number;
  unitPricePaise: number;
  totalPricePaise: number;
  configuration: CartItemConfiguration;
  artworkFileName?: string;
  artworkFileKey?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number, newTotalPaise: number) => void;
  attachArtwork: (id: string, fileName: string, fileKey: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      updateQuantity: (id, quantity, newTotalPaise) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id
              ? {
                  ...i,
                  quantity,
                  totalPricePaise: newTotalPaise,
                  unitPricePaise: Math.round(newTotalPaise / quantity),
                }
              : i
          ),
        })),
      attachArtwork: (id, fileName, fileKey) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, artworkFileName: fileName, artworkFileKey: fileKey } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "lisharo-cart-v1",
    }
  )
);
