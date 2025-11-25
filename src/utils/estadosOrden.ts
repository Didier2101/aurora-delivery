// src/utils/estadosOrden.ts
export interface EstadoOrden {
    texto: string;
    color: string;
}

export const mapEstadoOrden = (estado: string): EstadoOrden => {
    const estados: Record<string, EstadoOrden> = {
        'aceptada': {
            texto: 'En preparación',
            color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
        },
        'preparando': {
            texto: 'En preparación',
            color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
        },
        'en_camino': {
            texto: 'En camino',
            color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
        },
        'entregada': {
            texto: 'Entregada',
            color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
        },
        'cancelada': {
            texto: 'Cancelada',
            color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
        }
    };

    return estados[estado] || {
        texto: estado,
        color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    };
};