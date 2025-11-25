// src/hooks/dueno/useMetricasGenerales.ts
"use client";

import { useState, useEffect } from "react";
import { obtenerMetricasGenerales } from "@/src/actions/dueno/obtenerMetricasGenerales";

export interface MetricasGenerales {
    totalRestaurantes: number;
    totalOrdenesHoy: number;
    totalIngresosHoy: number;
    crecimientoTotal: number;
    ordenesPendientes: number;
    clientesActivos: number;
}

export function useMetricasGenerales() {
    const [metricas, setMetricas] = useState<MetricasGenerales | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cargarMetricas = async () => {
            try {
                setLoading(true);
                setError(null);

                const result = await obtenerMetricasGenerales();

                if (!result.success) {
                    setError(result.error ?? "Error al cargar métricas");
                    return;
                }

                setMetricas(result.data || null);
            } catch (err) {
                console.error("Error en useMetricasGenerales:", err);
                setError("Error inesperado al cargar métricas");
            } finally {
                setLoading(false);
            }
        };

        cargarMetricas();
    }, []);

    return { metricas, loading, error };
}