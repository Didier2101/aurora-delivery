"use client";

import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "../../providers/ThemeProvider";
import { useMounted } from "@/src/hooks/useMounted";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const mounted = useMounted();

    const getActiveClass = (buttonTheme: string) => {
        if (!mounted) {
            // Durante SSR, no mostrar ningún botón activo
            return "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800";
        }
        return theme === buttonTheme
            ? "bg-primary text-white"
            : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800";
    };

    // Skeleton mientras se monta
    if (!mounted) {
        return (
            <div className="flex items-center gap-2 bg-background border border-gray-200 dark:border-zinc-700 rounded-full p-2 shadow-sm">
                <button className="p-2 rounded-full transition text-gray-400 opacity-50" disabled aria-label="Cargando">
                    <Sun className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full transition text-gray-400 opacity-50" disabled aria-label="Cargando">
                    <Moon className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full transition text-gray-400 opacity-50" disabled aria-label="Cargando">
                    <Monitor className="w-5 h-5" />
                </button>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2 bg-background border border-gray-200 dark:border-zinc-700 rounded-full p-2 shadow-sm">
            <button
                onClick={() => setTheme("light")}
                className={`p-2 rounded-full transition ${getActiveClass("light")}`}
                aria-label="Modo claro"
            >
                <Sun className="w-5 h-5" />
            </button>
            <button
                onClick={() => setTheme("dark")}
                className={`p-2 rounded-full transition ${getActiveClass("dark")}`}
                aria-label="Modo oscuro"
            >
                <Moon className="w-5 h-5" />
            </button>
            <button
                onClick={() => setTheme("system")}
                className={`p-2 rounded-full transition ${getActiveClass("system")}`}
                aria-label="Modo del sistema"
            >
                <Monitor className="w-5 h-5" />
            </button>
        </div>
    );
}