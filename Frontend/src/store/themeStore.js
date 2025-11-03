import { create } from 'zustand';

export const useTheme = create((set) => ({
    isDark: false, // Initial theme state
    toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
}));