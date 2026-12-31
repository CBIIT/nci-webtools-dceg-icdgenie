import { create } from "zustand";

export const defaultModal = {
  open: false,
  title: "",
  body: "",
};

// setModal replaces the whole value and accepts either a value or an updater function
export const useSearchStore = create((set) => ({
  modal: defaultModal,
  setModal: (update) => set((state) => ({ modal: typeof update === "function" ? update(state.modal) : update })),
}));
