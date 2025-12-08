// src/components/ui/LoadingOverlay.tsx

'use client';

import { FaSpinner } from 'react-icons/fa';

interface LoadingOverlayProps {
    isLoading: boolean;
    message?: string;
}

/**
 * Componente de overlay de carga que se muestra sobre toda la pantalla
 * Uso: <LoadingOverlay isLoading={isLoading} message="Creando restaurante..." />
 */
export function LoadingOverlay({ isLoading, message = 'Procesando...' }: LoadingOverlayProps) {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center gap-4 min-w-[300px] max-w-md mx-4 animate-fadeIn">
                {/* Spinner con doble anillo */}
                <div className="relative w-20 h-20">
                    {/* Anillo exterior */}
                    <div className="absolute inset-0 border-4 border-orange-200 rounded-full"></div>
                    {/* Anillo giratorio */}
                    <div className="absolute inset-0 border-4 border-transparent border-t-orange-500 rounded-full animate-spin"></div>
                    {/* Icono central */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <FaSpinner className="text-orange-500 text-2xl animate-pulse" />
                    </div>
                </div>

                {/* Mensaje */}
                <div className="text-center">
                    <p className="text-lg font-semibold text-gray-900 mb-1">{message}</p>
                    <p className="text-sm text-gray-500">Por favor espera un momento...</p>
                </div>

                {/* Puntos de progreso animados */}
                <div className="flex gap-2 mt-2">
                    <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: '0ms', animationDuration: '1s' }}
                    ></div>
                    <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: '150ms', animationDuration: '1s' }}
                    ></div>
                    <div
                        className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: '300ms', animationDuration: '1s' }}
                    ></div>
                </div>
            </div>
        </div>
    );
}