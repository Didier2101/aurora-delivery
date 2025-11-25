"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/src/actions/auth/loginAction";
import { RUTAS_POR_ROL } from "@/src/constants/rutas";
import { useAuroraAlert } from "@/src/store/useAuroraAlert";
import type { LoginData } from "@/src/schemas/loginSchema";

export function useLogin() {
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const { showAlert } = useAuroraAlert();

    const login = (data: LoginData) => {
        setError(null);

        startTransition(async () => {
            const res = await loginAction(data);

            if (!res.success) {
                setError(res.message ?? "Error desconocido");
                showAlert("error", res.message ?? "Error al iniciar sesión");
                return;
            }

            showAlert("success", "Inicio de sesión exitoso 🎉");

            const ruta = RUTAS_POR_ROL[res.rol as keyof typeof RUTAS_POR_ROL] || "/";
            router.push(ruta);
        });
    };

    return { login, error, isPending };
}