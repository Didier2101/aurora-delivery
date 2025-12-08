// src/hooks/dueno/personal/useCrearPersonal.ts
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { crearPersonalAction } from '@/src/actions/dueno/personal/crearPersonalAction';
import type { CrearPersonalInput } from '@/src/schemas/personal/crearPersonalSchema';

interface UseCrearPersonalReturn {
    crearPersonal: (data: CrearPersonalInput) => Promise<boolean>;
    isLoading: boolean;
    error: string | null;
    fieldErrors: Record<string, string>;
    resetErrors: () => void;
}

export function useCrearPersonal(): UseCrearPersonalReturn {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const resetErrors = (): void => {
        setError(null);
        setFieldErrors({});
    };

    const crearPersonal = async (data: CrearPersonalInput): Promise<boolean> => {
        try {
            setIsLoading(true);
            resetErrors();

            const result = await crearPersonalAction(data);

            // Detener loading antes de mostrar SweetAlert
            setIsLoading(false);

            if (result.success) {
                // Mostrar éxito con SweetAlert2
                await Swal.fire({
                    icon: 'success',
                    title: '¡Personal creado!',
                    text: 'El miembro del personal ha sido registrado exitosamente',
                    confirmButtonColor: '#f97316',
                    timer: 2000,
                    showConfirmButton: false,
                });

                // Redirigir a lista de personal
                router.push('/dueno/personal');
                router.refresh();
                return true;
            } else {
                // Mostrar error con SweetAlert2
                await Swal.fire({
                    icon: 'error',
                    title: 'Error al crear personal',
                    text: result.error || 'Ocurrió un error al crear el personal',
                    confirmButtonColor: '#f97316',
                });

                setError(result.error || 'Error al crear personal');
                if (result.fieldErrors) {
                    setFieldErrors(result.fieldErrors);
                }
                return false;
            }
        } catch (err) {
            // Detener loading antes de mostrar SweetAlert
            setIsLoading(false);

            console.error('Error creando personal:', err);

            await Swal.fire({
                icon: 'error',
                title: 'Error inesperado',
                text: 'Ocurrió un error al procesar la solicitud',
                confirmButtonColor: '#f97316',
            });

            setError('Error al crear personal');
            return false;
        }
    };

    return {
        crearPersonal,
        isLoading,
        error,
        fieldErrors,
        resetErrors,
    };
}