// src/hooks/dueno/useOrdenesRecientes.ts
"use client";

import { useState, useEffect } from "react";
import { obtenerOrdenesRecientes } from "@/src/actions/dueno/obtenerOrdenesRecientes";

export interface OrdenReciente {
    id: string;
    restaurante: string;
    restauranteId: string;
    cliente: string;
    total: number;
    estado: string;
    tiempo: string;
}

export function useOrdenesRecientes() {
    const [ordenes, setOrdenes] = useState<OrdenReciente[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cargarOrdenes = async () => {
            try {
                setLoading(true);
                setError(null);

                const result = await obtenerOrdenesRecientes();

                if (!result.success) {
                    setError(result.error ?? "Error al cargar órdenes");
                    return;
                }

                setOrdenes(result.data || []);
            } catch (err) {
                console.error("Error en useOrdenesRecientes:", err);
                setError("Error inesperado al cargar órdenes");
            } finally {
                setLoading(false);
            }
        };

        cargarOrdenes();
    }, []);

    return { ordenes, loading, error };
}