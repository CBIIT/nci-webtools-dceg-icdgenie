import { create } from "zustand";

export const defaultForm = {
  input: "",
  inputType: "icd10",
  icd10Id: false,
  icd10pcsId: false,
  icd11Id: false,
  icdo3Id: false,
  icdo3Site: false,
  icdo3Morph: false,
  icdo4Id: false,
  icdo4Site: false,
  icdo4Morph: false,
  inputPlaceholder: "",
};

export const defaultResults = {
  loading: false,
  output: [],
  columns: [],
  columnExtensions: [],
};

const resolve = (update, current) => (typeof update === "function" ? update(current) : update);

// setForm / setResults replace the whole value and accept either a value or an updater function
export const useBatchQueryStore = create((set) => ({
  form: defaultForm,
  results: defaultResults,
  setForm: (update) => set((state) => ({ form: resolve(update, state.form) })),
  setResults: (update) => set((state) => ({ results: resolve(update, state.results) })),
}));
