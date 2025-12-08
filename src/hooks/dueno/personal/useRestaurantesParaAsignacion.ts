// src/hooks/dueno/personal/useRestaurantesParaAsignacion.ts
'use client';

import { useEffect, useState } from 'react';
import { obtenerRestaurantesParaAsignacion, type RestauranteParaAsignacion } from '@/src/actions/dueno/personal/obtenerRestaurantesParaAsignacion';

interface UseRestaurantesParaAsignacionReturn {
    restaurantes: RestauranteParaAsignacion[];
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export function useRestaurantesParaAsignacion(): UseRestaurantesParaAsignacionReturn {
    const [restaurantes, setRestaurantes] = useState<RestauranteParaAsignacion[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const cargarRestaurantes = async (): Promise<void> => {
        try {
            setIsLoading(true);
            setError(null);

            const result = await obtenerRestaurantesParaAsignacion();

            if (result.success && result.data) {
                setRestaurantes(result.data);
            } else {
                setError(result.error || 'Error al cargar restaurantes');
                setRestaurantes([]);
            }
        } catch (err) {
            console.error('Error cargando restaurantes:', err);
            setError('Error al cargar restaurantes');
            setRestaurantes([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        cargarRestaurantes();
    }, []);

    return {
        restaurantes,
        isLoading,
        error,
        refetch: cargarRestaurantes,
    };
}