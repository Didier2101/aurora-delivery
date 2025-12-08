// src/hooks/useLogout.ts
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { logoutAction } from '@/src/actions/auth/logoutAction';

export function useLogout() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const logout = async (): Promise<void> => {
        // Mostrar confirmación
        const result = await Swal.fire({
            title: '¿Cerrar sesión?',
            text: "¿Estás seguro de que quieres salir de la aplicación?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sí, cerrar sesión',
            cancelButtonText: 'Cancelar',
            background: '#fff',
            color: '#1f2937',
            customClass: {
                popup: 'rounded-xl shadow-2xl border border-gray-200',
                title: 'text-lg font-semibold text-gray-900',
                confirmButton: 'px-4 py-2 rounded-lg font-medium',
                cancelButton: 'px-4 py-2 rounded-lg font-medium'
            }
        });

        if (!result.isConfirmed) {
            return;
        }

        setIsLoading(true);

        try {
            // Ejecutar logout
            await logoutAction();

            // Mostrar éxito
            await Swal.fire({
                title: '¡Sesión cerrada!',
                text: 'Has cerrado sesión correctamente',
                icon: 'success',
                confirmButtonColor: '#10b981',
                confirmButtonText: 'Entendido',
                timer: 2000,
                timerProgressBar: true,
                background: '#fff',
                customClass: {
                    popup: 'rounded-xl shadow-2xl border border-gray-200'
                }
            });

            // Redirigir (por si el redirect del server action falla)
            router.refresh();
            router.push('/');

        } catch (error) {
            console.error('Error en logout:', error);

            // Mostrar error
            await Swal.fire({
                title: 'Error',
                text: 'No se pudo cerrar la sesión. Intenta nuevamente.',
                icon: 'error',
                confirmButtonColor: '#dc2626',
                confirmButtonText: 'Reintentar',
                background: '#fff',
                customClass: {
                    popup: 'rounded-xl shadow-2xl border border-gray-200'
                }
            });
        } finally {
            setIsLoading(false);
        }
    };

    return {
        logout,
        isLoading
    };
}