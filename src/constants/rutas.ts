// src/constants/rutas.ts
import { ROLES } from './roles';

export const RUTAS = {
    LOGIN: '/login',
    DOMICILIOS: '/domicilios',

    DASHBOARD: {
        [ROLES.DUENO]: '/dueno',
        [ROLES.ADMIN]: '/admin',
        [ROLES.REPARTIDOR]: '/repartidor',
        [ROLES.MESERO]: '/mesero',
    },
} as const;

// 🔁 Exportamos una versión directa para acceder por rol
export const RUTAS_POR_ROL = RUTAS.DASHBOARD;
