// src/hooks/personal/useObtenerPersonalDetalle.ts
import { useState, useEffect, useCallback } from 'react';
import { useAuroraAlert } from '@/src/store/useAuroraAlert';
import { obtenerPersonalDetalle } from '@/src/actions/personal/obtenerPersonalDetalleAction';
import type { Personal } from '@/src/types/personal';

interface UseObtenerPersonalDetalleProps {
    personalId: string;
    duenoId: string;
}

interface UseObtenerPersonalDetalleReturn {
    personal: Personal | null;
    isLoading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useObtenerPersonalDetalle({
    personalId,
    duenoId
}: UseObtenerPersonalDetalleProps): UseObtenerPersonalDetalleReturn {
    const [personal, setPersonal] = useState<Personal | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { showAlert } = useAuroraAlert();

    const cargarPersonalDetalle = useCallback(async () => {
        if (!personalId || !duenoId) {
            setError('ID de personal o dueño no proporcionado');
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const result = await obtenerPersonalDetalle(personalId, duenoId);

            if (!result.success) {
                throw new Error(result.error || 'Error al cargar los detalles del personal');
            }

            setPersonal(result.data as Personal);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
            setError(errorMessage);
            showAlert('error', errorMessage);
        } finally {
            setIsLoading(false);
        }
    }, [personalId, duenoId, showAlert]);

    useEffect(() => {
        cargarPersonalDetalle();
    }, [cargarPersonalDetalle]);

    const refetch = useCallback(() => {
        cargarPersonalDetalle();
    }, [cargarPersonalDetalle]);

    return {
        personal,
        isLoading,
        error,
        refetch
    };
}