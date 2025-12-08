// Tipos para gestión de personal
// Ubicación: src/types/personal.ts

export interface PerfilUsuario {
    id: string;
    nombre_completo: string;
    tipo: string;
    telefono: string;
    creado_en: string;
    restaurante_id: string;
    activo: boolean;
}

export interface PersonalListState {
    personal: PerfilUsuario[];
    loading: boolean;
    error: string | null;
    busqueda: string;
    totalCount?: number;
}

export interface PersonalListState {
    personal: PerfilUsuario[];
    loading: boolean;
    error: string | null;
    busqueda: string;
    totalCount?: number;
}