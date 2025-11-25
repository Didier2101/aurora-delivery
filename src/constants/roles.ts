// src/constants/roles.ts

export const ROLES = {
    DUENO: 'dueno',
    ADMINISTRADOR: 'administrador',
    REPARTIDOR: 'repartidor',
    MESERO: 'mesero',
    CLIENTE: 'cliente',
} as const;

export type Rol = (typeof ROLES)[keyof typeof ROLES];
