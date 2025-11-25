// src/hooks/dueno/useRestaurantesConEstadisticas.ts
"use client";

import { useState, useEffect } from "react";
import { obtenerRestaurantesConEstadisticas } from "@/src/actions/dueno/obtenerRestaurantesConEstadisticas";

export interface RestauranteConEstadisticas {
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
    ordenesHoy: number;
    ingresosHoy: number;
    ordenesPendientes: number;
    rating: number;
    crecimiento: number;
    tipo: string;
}

export function useRestaurantesConEstadisticas() {
    const [restaurantes, setRestaurantes] = useState<RestauranteConEstadisticas[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cargarRestaurantes = async () => {
            try {
                setLoading(true);
                setError(null);

                const result = await obtenerRestaurantesConEstadisticas();

                if (!result.success) {
                    setError(result.error ?? "Error al cargar restaurantes");
                    return;
                }

                setRestaurantes(result.data || []);
            } catch (err) {
                console.error("Error en useRestaurantesConEstadisticas:", err);
                setError("Error inesperado al cargar restaurantes");
            } finally {
                setLoading(false);
            }
        };

        cargarRestaurantes();
    }, []);

    return { restaurantes, loading, error };
}