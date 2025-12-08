import { crearIngredienteAction } from '@/src/actions/productos/ingredientes/crearIngredienteAction';
import { useState } from 'react';

interface UseCrearIngredienteReturn {
    isLoading: boolean;
    error: string | null;
    success: boolean;
    crearIngrediente: (data: { nombre: string; es_alergeno: boolean }) => Promise<{ success: boolean; ingredienteId?: string }>;
    resetState: () => void;
}

export function useCrearIngrediente(): UseCrearIngredienteReturn {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const crearIngrediente = async (data: { nombre: string; es_alergeno: boolean }) => {
        setIsLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const result = await crearIngredienteAction(data);

            if (result.success) {
                setSuccess(true);
            } else {
                setError(result.error || 'Error al crear el ingrediente');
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
        crearIngrediente,
        resetState
    };
}