// src/actions/dueno/personal/obtenerRestaurantesParaAsignacion.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export interface RestauranteParaAsignacion {
    id: string;
    nombre: string;
    slug: string;
    logo_url: string | null;
    direccion: string;
    esta_abierto: boolean;
}

interface ObtenerRestaurantesResult {
    success: boolean;
    data?: RestauranteParaAsignacion[];
    error?: string;
}

export async function obtenerRestaurantesParaAsignacion(): Promise<ObtenerRestaurantesResult> {
    try {
        const supabase = await createSupabaseServerClient();

        // Obtener el usuario actual
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return {
                success: false,
                error: 'Usuario no autenticado',
            };
        }

        // Obtener los restaurantes del dueño
        const { data: restaurantes, error: restaurantesError } = await supabase
            .from('restaurantes')
            .select('id, nombre, slug, logo_url, direccion, esta_abierto')
            .eq('dueno_id', user.id)
            .order('nombre');

        if (restaurantesError) {
            console.error('Error obteniendo restaurantes:', restaurantesError);
            return {
                success: false,
                error: 'Error al cargar los restaurantes',
            };
        }

        if (!restaurantes || restaurantes.length === 0) {
            return {
                success: false,
                error: 'No tienes restaurantes registrados. Crea uno primero.',
            };
        }

        return {
            success: true,
            data: restaurantes,
        };
    } catch (error) {
        console.error('Error inesperado:', error);
        return {
            success: false,
            error: 'Error al procesar la solicitud',
        };
    }
}