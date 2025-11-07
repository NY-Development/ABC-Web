// import { create } from "zustand";
// import i18n from "../i18n"; // we'll create this next

// export const useLanguageStore = create((set) => ({
//   lang: "en",
//   setLanguage: (lang) => {
//     i18n.changeLanguage(lang);
//     set({ lang });
//   },
// }));
import { create } from "zustand";

export const useLanguageStore = create((set) => ({
  language: "EN",
  toggleLanguage: () =>
    set((state) => ({
      language: state.language === "EN" ? "AM" : state.language === "AM" ? "OR" : "EN",
    })),
}));
