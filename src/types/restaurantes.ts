// src/types/restaurantes.ts
export interface Restaurante {
    id: string;
    dueno_id: string;
    nombre: string;
    slug: string;
    direccion: string;
    telefono?: string;
    logo_url?: string;
    esta_abierto: boolean;
    creado_en: string;
    actualizado_en: string;
}

export interface RestauranteCardProps {
    restaurante: Restaurante;
}

export interface MisRestaurantesResponse {
    data: Restaurante[];
    error?: string;
}