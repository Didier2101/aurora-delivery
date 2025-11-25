// src/hooks/useObtenerPersonal.ts
import { useState, useEffect, useCallback } from 'react';
import { useAuroraAlert } from '@/src/store/useAuroraAlert';
import { obtenerPersonal } from '@/src/actions/personal/obtenerPersonalAction';
import { Personal } from '@/src/types/personal';

interface UseObtenerPersonalProps {
    duenoId: string;
}

export function useObtenerPersonal({ duenoId }: UseObtenerPersonalProps) {
    const [personal, setPersonal] = useState<Personal[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { showAlert } = useAuroraAlert();

    const cargarPersonal = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await obtenerPersonal(duenoId);

            if (!result.success) {
                throw new Error(result.error || 'Error al cargar el personal');
            }

            setPersonal(result.data);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
            setError(errorMessage);
            showAlert('error', errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, [duenoId, showAlert]);

    useEffect(() => {
        if (duenoId) {
            cargarPersonal();
        }
    }, [duenoId, cargarPersonal]);

    const refetch = useCallback(() => {
        cargarPersonal();
    }, [cargarPersonal]);

    return {
        personal,
        isLoading,
        error,
        refetch
    };
}