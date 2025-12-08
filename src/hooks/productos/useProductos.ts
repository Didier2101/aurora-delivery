// src/hooks/productos/useProductos.ts
import { useState, useEffect, useCallback } from 'react';
import { obtenerProductosPorSlugAction } from '@/src/actions/productos/obtenerProductosAction';
import type { ProductoConRelaciones } from '@/src/types/producto';

interface UseProductosReturn {
    productos: ProductoConRelaciones[];
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export function useProductos(slugRestaurante: string): UseProductosReturn {
    const [productos, setProductos] = useState<ProductoConRelaciones[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProductos = useCallback(async () => {
        if (!slugRestaurante) return;

        setIsLoading(true);
        setError(null);

        try {
            const result = await obtenerProductosPorSlugAction(slugRestaurante);

            if (result.success && result.data) {
                console.log('🔍 [DEBUG HOOK] Primer producto recibido:', result.data[0]);
                setProductos(result.data);
            } else {
                setError(result.error || 'Error al cargar los productos');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setIsLoading(false);
        }
    }, [slugRestaurante]);

    useEffect(() => {
        fetchProductos();
    }, [fetchProductos]);

    return {
        productos,
        isLoading,
        error,
        refetch: fetchProductos
    };
}