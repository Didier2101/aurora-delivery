// src/hooks/restaurantes/useRestaurantePorSlug.ts
"use client";

import { obtenerRestaurantePorSlug } from "@/src/actions/dueno/restaurantes/obtenerRestaurantePorSlug";
import { useState, useEffect } from "react";

// Interfaces para los datos del restaurante
export interface HorarioRestaurante {
    id: string;
    dia: string;
    hora_apertura: string;
    hora_cierre: string;
    activo: boolean;
    restaurante_id: string;
}

export interface ConfiguracionRestaurante {
    id: string;
    clave: string;
    valor: unknown;
    restaurante_id: string;
}

export interface Personal {
    id: string;
    nombre: string;
    telefono: string | null;
    rol: string;
    activo: boolean;
    esta_en_reparto: boolean;
    usuario_id: string;
    restaurante_id: string;
}

export interface Promocion {
    id: string;
    nombre: string;
    descripcion: string | null;
    descuento_porcentaje: number;
    aplica_a: string;
    objetivo_id: string | null;
    activa: boolean;
    fecha_inicio: string | null;
    fecha_fin: string | null;
    solo_nuevos_clientes: boolean;
    restaurante_id: string;
}

export interface Categoria {
    id: string;
    nombre: string;
    descripcion: string | null;
    activa: boolean;
    restaurante_id: string;
}

export interface Ingrediente {
    id: string;
    nombre: string;
    es_alergeno: boolean;
}

export interface ProductoIngrediente {
    id: string;
    producto_id: string;
    ingrediente_id: string;
    requerido: boolean;
    ingrediente: Ingrediente;
}

export interface OpcionItem {
    id: string;
    nombre: string;
    precio_adicional: number;
    activo: boolean;
    grupo_id: string;
}

export interface OpcionGrupo {
    id: string;
    nombre: string;
    obligatorio: boolean;
    multiple: boolean;
    restaurante_id: string;
    opciones_item: OpcionItem[];
}

export interface ProductoOpcion {
    id: string;
    producto_id: string;
    grupo_id: string;
    grupo: OpcionGrupo;
}

export interface Producto {
    id: string;
    nombre: string;
    descripcion: string | null;
    precio: number;
    imagen_url: string | null;
    activo: boolean;
    agotado: boolean;
    restaurante_id: string;
    categoria_id: string;
    categoria: Categoria;
    producto_ingredientes: ProductoIngrediente[];
    producto_opciones: ProductoOpcion[];
}

export interface Restaurante {
    id: string;
    nombre: string;
    slug: string;
    telefono: string;
    direccion: string;
    logo_url: string | null;
    lat: number;
    lng: number;
    esta_abierto: boolean;
    valor_envio_base: number;
    distancia_base_km: number;
    valor_km_adicional: number;
    radio_entrega_metros: number;
    dueno_id: string;
    created_at: string;
    actualizado_en: string;

    // Relaciones
    horarios_restaurante: HorarioRestaurante[];
    configuraciones_restaurante: ConfiguracionRestaurante[];
    personal: Personal[];
    promociones: Promocion[];
    categorias: Categoria[];
    productos: Producto[];
    opciones_grupo: OpcionGrupo[];
}

// Interface para métricas
export interface MetricasRestaurante {
    ventasHoy: number;
    ordenesHoy: number;
    ordenesPendientes: number;
    totalOrdenes: number;
    promedioTicket: number;
    rating: number;
}

// Interface principal
export interface RestauranteCompleto {
    restaurante: Restaurante;
    metricas: MetricasRestaurante;
}

export function useRestaurantePorSlug(slug: string) {
    const [data, setData] = useState<RestauranteCompleto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cargarRestaurante = async () => {
            try {
                setLoading(true);
                setError(null);

                console.log('🚀 [HOOK] Cargando restaurante completo...', { slug });

                const result = await obtenerRestaurantePorSlug(slug);

                if (!result.success || !result.data) {
                    setError(result.error ?? "Error al cargar el restaurante");
                    return;
                }

                setData(result.data);
            } catch (err) {
                console.error("💥 [HOOK] Error inesperado:", err);
                setError("Error inesperado al cargar el restaurante");
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            cargarRestaurante();
        }
    }, [slug]);

    return { data, loading, error };
}