// src/hooks/restaurantes/useCrearRestaurante.ts

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useAuroraAlert } from "@/src/store/useAuroraAlert";
import type { CrearRestauranteInputExtendido } from "@/src/schemas/restaurantes/crear-restaurante-schema";
import { crearRestaurante } from "@/src/actions/dueno/restaurantes/crearRestauranteAction";

type CrearData = CrearRestauranteInputExtendido & {
    logoFile?: File | null;
};

export function useCrearRestaurante() {
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const { showAlert } = useAuroraAlert();

    const crear = (data: CrearData) => {
        setError(null);




        startTransition(async () => {
            try {

                const res = await crearRestaurante(data, data.logoFile);


                if (!res.success) {


                    // Manejar específicamente el error de autenticación
                    if (res.error?.includes('No estás autenticado')) {
                        setError('Sesión expirada. Por favor, inicia sesión nuevamente.');
                        showAlert("error", "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.");

                        // Redirigir al login después de un breve delay
                        setTimeout(() => {
                            router.push('/auth/login');
                        }, 2000);
                        return;
                    }

                    setError(res.error ?? "Error desconocido");
                    showAlert("error", res.error ?? "Error al crear restaurante");
                    return;
                }


                showAlert(
                    "success",
                    `¡Restaurante "${res.data?.nombre}" creado exitosamente! 🎉`
                );

                // Redirigir al dashboard del restaurante
                router.push(`/dueno/restaurantes/${res.data?.slug}`);

            } catch (err) {


                const errorMessage = err instanceof Error
                    ? `Error: ${err.message}`
                    : "Error inesperado al crear restaurante";

                setError(errorMessage);
                showAlert("error", errorMessage);
            }
        });
    };

    return { crear, error, isPending };
}