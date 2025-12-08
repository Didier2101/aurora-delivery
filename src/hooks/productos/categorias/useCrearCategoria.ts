import { crearCategoriaAction } from '@/src/actions/productos/caregorias/crearCategoriaAction';
import { useState } from 'react';

interface UseCrearCategoriaReturn {
    isLoading: boolean;
    error: string | null;
    success: boolean;
    crearCategoria: (data: { nombre: string; descripcion?: string }) => Promise<{ success: boolean; categoriaId?: string }>;
    resetState: () => void;
}

export function useCrearCategoria(slugRestaurante: string): UseCrearCategoriaReturn {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const crearCategoria = async (data: { nombre: string; descripcion?: string }) => {
        setIsLoading(true);
        setError(null);
        setSuccess(false);

        try {
            console.log('🔍 [DEBUG useCrearCategoria] slugRestaurante:', slugRestaurante);
            console.log('🔍 [DEBUG useCrearCategoria] data:', data);

            const result = await crearCategoriaAction({
                slug_restaurante: slugRestaurante,
                nombre: data.nombre,
                descripcion: data.descripcion
            });

            if (result.success) {
                setSuccess(true);
            } else {
                setError(result.error || 'Error al crear la categoría');
            }

            return result;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setIsLoading(false);
        }
    };

    const resetState = () => {
        setError(null);
        setSuccess(false);
        setIsLoading(false);
    };

    return {
        isLoading,
        error,
        success,
        crearCategoria,
        resetState
    };
}