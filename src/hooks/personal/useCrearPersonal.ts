// src/hooks/useCrearPersonal.ts
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { Restaurante } from '@/src/types/personal';
import { useAuroraAlert } from '@/src/store/useAuroraAlert';
import { CreatePersonalInput } from '@/src/schemas/personal/personal';
import { createPersonal } from '@/src/actions/personal/crearPersonalAction';

interface UseCrearPersonalProps {
    restaurantes: Restaurante[];
    duenoId: string;
}

export function useCrearPersonal({ restaurantes, duenoId }: UseCrearPersonalProps) {
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const [success, setSuccess] = useState(false);
    const router = useRouter();
    const { showAlert } = useAuroraAlert();

    const handleCreatePersonal = async (data: CreatePersonalInput) => {
        setError(null);
        setSuccess(false);

        startTransition(async () => {
            const result = await createPersonal(data, duenoId);

            if (!result.success) {
                setError(result.error || 'Error al crear el personal');
                showAlert('error', result.error || 'Error al crear el personal');
                return;
            }

            setSuccess(true);
            showAlert('success', 'Personal creado exitosamente 🎉');

            // Redirigir después de 2 segundos para que el usuario vea el mensaje
            setTimeout(() => {
                router.push('/dueno/personal');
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
        handleCreatePersonal,
        resetState,
        restaurantes,
    };
}