// src/constants/rutas.ts
import { ROLES } from './roles';

export const RUTAS = {
    LOGIN: '/login',
    DOMICILIOS: '/domicilios',

    DASHBOARD: {
        [ROLES.DUENO]: '/dueno',
        [ROLES.ADMINISTRADOR]: '/administrador',
        [ROLES.REPARTIDOR]: '/repartidor',
        [ROLES.MESERO]: '/mesero',
        [ROLES.COCINERO]: '/cocinero', // ✅ Agregar cocinero
        [ROLES.CAJERO]: '/cajero',     // ✅ Agregar cajero
    },
} as const;

// 🔁 Exportamos una versión directa para acceder por rol
export const RUTAS_POR_ROL = RUTAS.DASHBOARD;