"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

type ThemeProviderProps = {
    children: React.ReactNode;
    defaultTheme?: Theme;
    storageKey?: string;
};

type ThemeProviderState = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
};

const initialState: ThemeProviderState = {
    theme: "system",
    setTheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
    children,
    defaultTheme = "system",
    storageKey = "theme",
}: ThemeProviderProps) {
    // Inicialización lazy: solo se ejecuta una vez al crear el estado
    const [theme, setThemeState] = useState<Theme>(() => {
        // Durante SSR, siempre retornar defaultTheme
        if (typeof window === "undefined") {
            return defaultTheme;
        }

        // En el cliente, intentar leer del localStorage
        try {
            const savedTheme = localStorage.getItem(storageKey) as Theme | null;
            return savedTheme || defaultTheme;
        } catch {
            return defaultTheme;
        }
    });

    // Función para aplicar el tema al documento
    const applyTheme = (themeToApply: "light" | "dark") => {
        const root = window.document.documentElement;
        root.classList.remove("light", "dark");
        root.classList.add(themeToApply);
    };

    // Efecto para aplicar el tema cuando cambia
    useEffect(() => {
        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light";
            applyTheme(systemTheme);

            try {
                localStorage.removeItem(storageKey);
            } catch {
                // Ignorar errores de localStorage
            }

            // Listener para cambios en la preferencia del sistema
            const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
            const handleChange = (e: MediaQueryListEvent) => {
                applyTheme(e.matches ? "dark" : "light");
            };
            mediaQuery.addEventListener("change", handleChange);
            return () => mediaQuery.removeEventListener("change", handleChange);
        } else {
            applyTheme(theme);
            try {
                localStorage.setItem(storageKey, theme);
            } catch {
                // Ignorar errores de localStorage
            }
        }
    }, [theme, storageKey]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    const value = {
        theme,
        setTheme,
    };

    return (
        <ThemeProviderContext.Provider value={value}>
            {children}
        </ThemeProviderContext.Provider>
    );
}

export const useTheme = () => {
    const context = useContext(ThemeProviderContext);

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider");

    return context;
};