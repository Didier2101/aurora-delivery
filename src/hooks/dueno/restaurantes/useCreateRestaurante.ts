'use client';

import { crearRestauranteAction } from '@/src/actions/dueno/restaurantes/crearRestauranteAction';
import { validateImageFile } from '@/src/utils/imageUtils';
import { generateSlug, validateSlug } from '@/src/utils/slugUtils';
import { useState } from 'react';
import Swal from 'sweetalert2';



interface UseCreateRestauranteResult {
    isLoading: boolean;
    error: string | null;
    success: boolean;
    crearRestaurante: (data: FormData) => Promise<void>;
    generateSlugFromName: (nombre: string) => string;
    validateSlugInput: (slug: string) => { isValid: boolean; error?: string };
    validateImage: (file: File) => { isValid: boolean; error?: string };
    reset: () => void;
}

export function useCreateRestaurante(): UseCreateRestauranteResult {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const showErrorAlert = (message: string): void => {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: message,
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Entendido'
        });
    };

    const showSuccessAlert = (slug?: string): void => {
        Swal.fire({
            icon: 'success',
            title: '¡Éxito!',
            html: slug
                ? `Restaurante creado correctamente<br><small>URL: restaurantapp.com/${slug}</small>`
                : 'Restaurante creado correctamente',
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Ir al Dashboard',
            timer: 3000,
            timerProgressBar: true
        });
    };

    const crearRestaurante = async (formData: FormData): Promise<void> => {
        setIsLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const result = await crearRestauranteAction(formData);

            if (result.success && result.restauranteSlug) {
                setSuccess(true);
                showSuccessAlert(result.restauranteSlug);

                // Redirigir por slug después de éxito
                setTimeout(() => {
                    window.location.href = `/dueno/restaurantes/${result.restauranteSlug}/dashboard`;
                }, 3000);

            } else if (result.success && result.restauranteId) {
                // Fallback: si no hay slug pero sí ID, redirigir por ID
                setSuccess(true);
                showSuccessAlert();
                setTimeout(() => {
                    window.location.href = `/dueno/restaurantes/${result.restauranteId}/dashboard`;
                }, 3000);

            } else {
                const errorMsg = result.error || 'Error desconocido al crear el restaurante';
                setError(errorMsg);
                showErrorAlert(errorMsg);
            }
        } catch (err) {
            console.error('Error en useCreateRestaurante:', err);
            const errorMessage = 'Error inesperado. Por favor intenta nuevamente.';
            setError(errorMessage);
            showErrorAlert(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const generateSlugFromName = (nombre: string): string => {
        return generateSlug(nombre);
    };

    const validateSlugInput = (slug: string): { isValid: boolean; error?: string } => {
        return validateSlug(slug);
    };

    const validateImage = (file: File): { isValid: boolean; error?: string } => {
        return validateImageFile(file);
    };

    const reset = () => {
        setIsLoading(false);
        setError(null);
        setSuccess(false);
    };

    return {
        isLoading,
        error,
        success,
        crearRestaurante,
        generateSlugFromName,
        validateSlugInput,
        validateImage,
        reset,
    };
}