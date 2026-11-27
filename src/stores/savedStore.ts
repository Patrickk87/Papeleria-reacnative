
import { create } from 'zustand';

import type { Product } from '../types';

interface SavedStore {
  savedItems: Product[];

  addItem: (item: Product) => void;

  removeItem: (id: string) => void;

  isItemSaved: (id: string) => boolean;
}

export const useSavedStore = create<SavedStore>()((set, get) => ({
  savedItems: [],

  addItem: (item) =>
    set((state) => ({
      savedItems: state.savedItems.some(
        (savedItem) => savedItem.id === item.id,
      )
        ? state.savedItems
        : [...state.savedItems, item],
    })),

  removeItem: (id) =>
    set((state) => ({
      savedItems: state.savedItems.filter(
        (item) => item.id !== id,
      ),
    })),

  isItemSaved: (id) =>
    get().savedItems.some((item) => item.id === id),
}));
