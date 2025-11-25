// src/components/ui/EmptyState.tsx
import React from "react";

interface EmptyStateProps {
    icono?: string;
    titulo: string;
    descripcion: string;
    accion?: React.ReactNode;
}

export default function EmptyState({ icono, titulo, descripcion, accion }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            <div className="text-center max-w-md">
                {icono && (
                    <div className="text-6xl mb-6 animate-bounce">
                        {icono}
                    </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {titulo}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    {descripcion}
                </p>
                {accion && (
                    <div className="flex justify-center">
                        {accion}
                    </div>
                )}
            </div>
        </div>
    );
}