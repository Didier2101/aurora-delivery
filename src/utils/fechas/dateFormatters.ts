/**
 * Utilidades para formateo de fechas en español
 */

export const formatDate = {
    /**
     * Formato completo: "martes, 17 de diciembre de 2024"
     */
    full: (date: Date = new Date()): string => {
        return date.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    /**
     * Formato corto: "17/12/2024"
     */
    short: (date: Date = new Date()): string => {
        return date.toLocaleDateString('es-ES');
    },

    /**
     * Fecha y hora: "17/12/2024, 14:30"
     */
    dateTime: (date: Date = new Date()): string => {
        return date.toLocaleString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    /**
     * Solo hora: "14:30"
     */
    time: (date: Date = new Date()): string => {
        return date.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }
};