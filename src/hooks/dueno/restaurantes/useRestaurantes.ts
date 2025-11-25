// src/hooks/restaurantes/useRestaurantes.ts
"use client";

import { obtenerRestaurantes } from "@/src/actions/dueno/restaurantes/obtenerRestaurantes";
import { useState, useEffect } from "react";

export interface RestauranteResumen {
    id: string;
    nombre: string;
    slug: string;
    logo_url: string | null;
    direccion: string;
    telefono: string;
    esta_abierto: boolean;
    valor_envio_base: number;
    radio_entrega_metros: number;
    creado_en: string;
    actualizado_en: string;
}

export function useRestaurantes() {
    const [restaurantes, setRestaurantes] = useState<RestauranteResumen[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cargarRestaurantes = async () => {
            try {
                setLoading(true);
                setError(null);

                console.log('🚀 [HOOK] Cargando restaurantes...');

                const result = await obtenerRestaurantes();

                console.log('📨 [HOOK] Respuesta del action:', {
                    success: result.success,
                    error: result.error,
                    cantidad: result.data?.length
                });

                if (!result.success) {
                    setError(result.error ?? "Error al cargar los restaurantes");
                    return;
                }

                // Verificación de tipo segura
                if (result.data && Array.isArray(result.data)) {
                    setRestaurantes(result.data);
                } else {
                    console.warn('⚠️ [HOOK] Data no es un array:', result.data);
                    setRestaurantes([]);
                }
            } catch (err) {
                console.error("💥 [HOOK] Error inesperado en useRestaurantes:", err);
                setError("Error inesperado al cargar los restaurantes");
            } finally {
                setLoading(false);
            }
        };

        cargarRestaurantes();
    }, []);

    return { restaurantes, loading, error };
}