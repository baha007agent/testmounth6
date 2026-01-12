import { create } from "zustand";

export const todoListStore = create((set) => ({
  data: [],

  addProduct: (product) =>
    set((state) => ({
      data: [...state.data, product],
    })),
}));
