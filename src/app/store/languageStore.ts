// src/app/store/languageStore.ts

import { create } from 'zustand';

// Mendefinisikan tipe untuk state dan action-nya
interface LanguageState {
  lang: 'id' | 'en';
  setLang: (language: 'id' | 'en') => void;
}

// Membuat store
export const useLanguageStore = create<LanguageState>((set) => ({
  // Nilai awal (default state)
  lang: 'id',

  // Action untuk mengubah state
  setLang: (newLang) => set({ lang: newLang }),
}));