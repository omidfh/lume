import { create } from "zustand";
import type { Bag } from "../types/bag";
import { persist } from "zustand/middleware";

type BagStore = {
  items: Bag[];
  clearCart: () => void;
  addItem: (item: Bag) => void;
  addQuantityToItem: (itemData: Bag) => void;
  reduceItemQuantity: (itemData: Bag) => void;
  removeItem: (itemData: Bag) => void;
};

export function compareItems(item: Bag, data: Bag): boolean {
  return (
    item.id === data.id && item.color === data.color && item.size === data.size
  );
}

export const useBag = create<BagStore>()(
  persist(
    (set) => ({
      items: [],
      clearCart: () => set({ items: [] }),
      addItem: (item) => {
        set((state) => {
          const exists = state.items.some((savedItem) =>
            compareItems(savedItem, item),
          );

          return {
            items: exists
              ? state.items.map((savedItem) =>
                  compareItems(savedItem, item)
                    ? { ...savedItem, quantity: savedItem.quantity + item.quantity }
                    : savedItem,
                )
              : [...state.items, item],
          };
        });
      },
      addQuantityToItem: (data) => {
        set((state) => ({
          items: state.items.map((item) =>
            compareItems(item, data)
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        }));
      },

      reduceItemQuantity: (data) => {
        if (data.quantity === 1) return;

        set((state) => ({
          items: state.items.map((item) =>
            compareItems(item, data)
              ? { ...item, quantity: Math.max(1, item.quantity - 1) }
              : item,
          ),
        }));
      },

      removeItem: (data) => {
        set((state) => ({
          items: state.items.filter((item) => !compareItems(item, data)),
        }));
      },
    }),
    {
      name: "bag-items",
      partialize: (state) => ({
        items: state.items,
      }),
    },
  ),
);
