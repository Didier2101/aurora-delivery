// src/hooks/dueno/restaurantes/useRestaurantePorSlug.ts
'use client';

import { useState, useEffect, useCallback } from 'react';
import { obtenerRestaurantePorSlug } from '@/src/actions/dueno/restaurantes/obtenerRestaurantePorSlugAction';
import type { RestauranteDetalle } from '@/src/types/restaurante-por-slug';

export function useRestaurantePorSlug(slug: string) {
    const [restaurante, setRestaurante] = useState<RestauranteDetalle | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRestaurante = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const result = await obtenerRestaurantePorSlug(slug);

            if (result.error) {
                setError(result.error);
            } else {
                setRestaurante(result.data);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setLoading(false);
        }
    }, [slug]);

    useEffect(() => {
        if (slug) {
            fetchRestaurante();
        }
    }, [slug, fetchRestaurante]);

    const refetch = async () => {
        await fetchRestaurante();
    };

    return {
        restaurante,
        loading,
        error,
        refetch
    };
}