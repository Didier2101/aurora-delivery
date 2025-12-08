import { obtenerCategoriasRestauranteAction } from '@/src/actions/productos/caregorias/obtenerCategoriasAction';
import { useState, useEffect, useCallback } from 'react';

interface Categoria {
    id: string;
    nombre: string;
    descripcion: string | null;
    activa: boolean;
}

interface UseCategoriasRestauranteReturn {
    categorias: Categoria[];
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export function useCategoriasRestaurante(restauranteId: string): UseCategoriasRestauranteReturn {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchCategorias = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await obtenerCategoriasRestauranteAction(restauranteId);

            if (result.success && result.data) {
                setCategorias(result.data);
            } else {
                setError(result.error || 'Error al cargar las categorías');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setIsLoading(false);
        }
    }, [restauranteId]);

    useEffect(() => {
        if (restauranteId) {
            fetchCategorias();
        }
    }, [restauranteId, fetchCategorias]);

    return {
        categorias,
        isLoading,
        error,
        refetch: fetchCategorias
    };
}