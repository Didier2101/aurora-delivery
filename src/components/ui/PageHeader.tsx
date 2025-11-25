// src/components/ui/PageHeader.tsx
import { ReactNode } from 'react';

interface PageHeaderProps {
    titulo: string;
    subtitulo?: string;
    icono: ReactNode;
    acciones?: ReactNode;
}

export default function PageHeader({ titulo, subtitulo, icono, acciones }: PageHeaderProps) {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                        {icono}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {titulo}
                        </h1>
                        {subtitulo && (
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                                {subtitulo}
                            </p>
                        )}
                    </div>
                </div>
                {acciones && <div>{acciones}</div>}
            </div>
        </div>
    );
}