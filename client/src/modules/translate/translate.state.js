import { create } from "zustand";

export const defaultForm = {
  code: "",
  from: "icd10", // "icd10" (10 -> 11) or "icd11" (11 -> 10)
};

export const defaultResults = {
  loading: false,
  data: null, // response payload from /api/translate
};

const resolve = (update, current) => (typeof update === "function" ? update(current) : update);

// setForm / setResults replace the whole value and accept either a value or an updater function
export const useTranslateStore = create((set) => ({
  form: defaultForm,
  results: defaultResults,
  setForm: (update) => set((state) => ({ form: resolve(update, state.form) })),
  setResults: (update) => set((state) => ({ results: resolve(update, state.results) })),
}));
