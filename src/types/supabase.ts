// src/types/supabase.ts
export interface PersonalDB {
    id: string;
    usuario_id: string;
    restaurante_id: string;
    rol: string;
    nombre: string;
    telefono: string;
    activo: boolean;
    esta_en_reparto: boolean;
    creado_en: string;
    restaurantes: {
        id: string;
        nombre: string;
        direccion: string;
        telefono: string;
    }[]; // ← Cambiar a array
}