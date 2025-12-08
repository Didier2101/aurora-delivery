// src/hooks/productos/useCrearProducto.ts
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useAuroraAlert } from '@/src/store/useAuroraAlert';
import { crearProducto } from '@/src/actions/productos/crearProductoAction';
import type { CrearProductoInput } from '@/src/types/producto';

interface UseCrearProductoReturn {
    isLoading: boolean;
    error: string | null;
    success: boolean;
    crearProducto: (data: CrearProductoInput) => Promise<void>;
    resetState: () => void;
}

export function useCrearProducto(restauranteId: string): UseCrearProductoReturn {
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const [success, setSuccess] = useState(false);
    const router = useRouter();
    const { showAlert } = useAuroraAlert();

    const handleCrearProducto = async (data: CrearProductoInput) => {
        setError(null);
        setSuccess(false);

        startTransition(async () => {
            // Filter ingredients to only include those with a valid ingrediente_id
            const ingredientesValidos = (data.ingredientes ?? [])
                .filter((ing): ing is { ingrediente_id: string; requerido: boolean } =>
                    ing.ingrediente_id !== undefined
                )
                .map(ing => ({
                    ingrediente_id: ing.ingrediente_id,
                    requerido: ing.requerido
                }));

            const result = await crearProducto({
                ...data,
                slug_restaurante: restauranteId,
                activo: data.activo ?? true, // Ensure activo is always boolean
                ingredientes: ingredientesValidos,
                opciones_grupos: data.opciones_grupos ?? []
            });

            if (!result.success) {
                setError(result.error || 'Error al crear el producto');
                showAlert('error', result.error || 'Error al crear el producto');
                return;
            }

            setSuccess(true);
            showAlert('success', `Producto "${result.data?.nombre}" creado exitosamente 🎉`);

            // Redirigir después de 2 segundos
            setTimeout(() => {
                router.push(`/administrador/restaurantes/${restauranteId}/menu/lista`);
            }, 2000);
        });
    };

    const resetState = () => {
        setError(null);
        setSuccess(false);
    };

    return {
        isLoading: isPending,
        error,
        success,
        crearProducto: handleCrearProducto,
        resetState
    };
}