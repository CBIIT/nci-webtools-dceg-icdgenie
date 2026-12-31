import { create } from "zustand";

export const defaultForm = {
  input: "",
  from: "icd10", // "icd10" (10 -> 11) or "icd11" (11 -> 10)
  id: false, // Participant ID column present in the input
};

export const defaultResults = {
  loading: false,
  from: "icd10",
  id: false, // whether the submitted batch included Participant IDs
  output: [], // array of per-input results from /api/batch-translate
};

const resolve = (update, current) => (typeof update === "function" ? update(current) : update);

// setForm / setResults replace the whole value and accept either a value or an updater function
export const useBatchTranslateStore = create((set) => ({
  form: defaultForm,
  results: defaultResults,
  setForm: (update) => set((state) => ({ form: resolve(update, state.form) })),
  setResults: (update) => set((state) => ({ results: resolve(update, state.results) })),
}));
