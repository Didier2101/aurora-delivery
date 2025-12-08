import { obtenerIngredientesAction } from '@/src/actions/productos/ingredientes/obtenerIngredientesAction';
import { useState, useEffect } from 'react';

interface Ingrediente {
    id: string;
    nombre: string;
    es_alergeno: boolean;
}

interface UseIngredientesReturn {
    ingredientes: Ingrediente[];
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export function useIngredientes(): UseIngredientesReturn {
    const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchIngredientes = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await obtenerIngredientesAction();

            if (result.success && result.data) {
                setIngredientes(result.data);
            } else {
                setError(result.error || 'Error al cargar los ingredientes');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error desconocido');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchIngredientes();
    }, []);

    return {
        ingredientes,
        isLoading,
        error,
        refetch: fetchIngredientes
    };
}