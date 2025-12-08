// src/constants/roles.ts
export const ROLES = {
    DUENO: 'dueno',
    ADMINISTRADOR: 'administrador',
    REPARTIDOR: 'repartidor',
    MESERO: 'mesero',
    CLIENTE: 'cliente',
    COCINERO: 'cocinero',
    CAJERO: 'cajero',
} as const;

export type Rol = (typeof ROLES)[keyof typeof ROLES];

// Mapeo de roles a etiquetas en español
export const ROLE_LABELS: Record<Rol, string> = {
    [ROLES.DUENO]: "Dueño",
    [ROLES.ADMINISTRADOR]: "Administrador",
    [ROLES.REPARTIDOR]: "Repartidor",
    [ROLES.MESERO]: "Mesero",
    [ROLES.CLIENTE]: "Cliente",
    [ROLES.COCINERO]: "Cocinero",
    [ROLES.CAJERO]: "Cajero",
};

// Función para obtener la etiqueta en español de un rol
export function getRoleLabel(rol: Rol): string {
    return ROLE_LABELS[rol] || rol;
}

// Función para obtener las iniciales del nombre
export function getInitials(nombre: string): string {
    return nombre
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}