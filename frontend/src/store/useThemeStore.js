import { create } from 'zustand'

export const useThemeStore = create((set) => ({
    theme: localStorage.getItem("meetly-theme") || "night",
    setTheme: (theme) => {
        localStorage.setItem("meetly-theme", theme);
        set({theme})
    },
    
}));