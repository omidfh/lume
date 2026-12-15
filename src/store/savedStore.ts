import { create } from "zustand";
import { persist } from "zustand/middleware";

type SavedStore = {
  items: string[];
  addItem: (item: string) => void;
  removeItem: (itemData: string) => void;
};

export const useSaved = create<SavedStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) =>
        set((state) => ({
          items: state.items.some((saved) => saved === item)
            ? state.items
            : [...state.items, item],
        })),

      removeItem: (data) => {
        set((state) => ({
          items: state.items.filter((item) => !(item === data)),
        }));
      },
    }),
    {
      name: "saved-items",
      version: 1,
      migrate: (persistedState) => {
        const old = persistedState as { items: { id: string }[] };
        return { items: old.items.map((product) => product.id) };
      },
      partialize: (state) => ({
        items: state.items,
      }),
    },
  ),
);
