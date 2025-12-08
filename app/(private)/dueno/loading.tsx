import { FaSpinner } from 'react-icons/fa';

/**
 * Loading UI para Next.js 15 - Se muestra automáticamente durante navegación
 * Este componente aparece cuando Next.js está cargando una nueva página
 */
export default function Loading() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-50">
            <div className="text-center">
                {/* Spinner grande */}
                <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 border-4 border-orange-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-transparent border-t-orange-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <FaSpinner className="text-orange-500 text-3xl animate-pulse" />
                    </div>
                </div>

                {/* Texto */}
                <p className="text-lg text-gray-700 font-semibold mb-2">Cargando...</p>
                <p className="text-sm text-gray-500">Por favor espera</p>

                {/* Barra de progreso */}
                <div className="mt-6 w-64 mx-auto">
                    <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full animate-progress"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}