// src/hooks/dueno/restaurantes/useMisRestaurantes.ts
'use client';

import { useState, useEffect } from 'react';
import { obtenerMisRestaurantes } from '@/src/actions/dueno/restaurantes/obtenerRestaurantesAction';
import type { Restaurante } from '@/src/types/restaurantes';

export interface UseMisRestaurantesReturn {
    restaurantes: Restaurante[];
    loading: boolean;
    error?: string;
    refetch: () => Promise<void>;
}

export function useMisRestaurantes(): UseMisRestaurantesReturn {
    const [restaurantes, setRestaurantes] = useState<Restaurante[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>();

    const fetchRestaurantes = async () => {
        setLoading(true);
        setError(undefined);

        try {
            const result = await obtenerMisRestaurantes();

            if (result.error) {
                setError(result.error);
            } else {
                setRestaurantes(result.data);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurantes();
    }, []);

    return {
        restaurantes,
        loading,
        error,
        refetch: fetchRestaurantes,
    };
}