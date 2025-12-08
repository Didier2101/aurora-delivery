import { obtenerOpcionesGruposAction } from '@/src/actions/productos/opciones/obtenerOpcionesGruposAction';
import { useState, useEffect } from 'react';

interface OpcionGrupo {
    id: string;
    nombre: string;
    obligatorio: boolean;
    multiple: boolean;
}

interface UseOpcionesGruposReturn {
    grupos: OpcionGrupo[];
    isLoading: boolean;
    error: string | null;
}

export function useOpcionesGrupos(restauranteId: string): UseOpcionesGruposReturn {
    const [grupos, setGrupos] = useState<OpcionGrupo[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchGrupos = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const result = await obtenerOpcionesGruposAction(restauranteId);

                if (result.success && result.data) {
                    setGrupos(result.data);
                } else {
                    setError(result.error || 'Error al cargar los grupos de opciones');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error desconocido');
            } finally {
                setIsLoading(false);
            }
        };

        if (restauranteId) {
            fetchGrupos();
        }
    }, [restauranteId]);

    return {
        grupos,
        isLoading,
        error
    };
}