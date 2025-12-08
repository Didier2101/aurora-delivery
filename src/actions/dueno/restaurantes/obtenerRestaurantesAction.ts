// src/actions/dueno/restaurantes/obtenerRestaurantesAction.ts
'use server';


import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import type { MisRestaurantesResponse } from '@/src/types/restaurantes';

export async function obtenerMisRestaurantes(): Promise<MisRestaurantesResponse> {
    try {
        const supabase = await createSupabaseServerClient();

        // Obtener el usuario actual
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            return { data: [], error: 'No autenticado' };
        }

        // Obtener los restaurantes del dueño
        const { data, error } = await supabase
            .from('restaurantes')
            .select('*')
            .order('creado_en', { ascending: false });

        if (error) {
            console.error('Error obteniendo restaurantes:', error);
            return { data: [], error: error.message };
        }

        return { data: data || [] };
    } catch (error) {
        console.error('Error inesperado:', error);
        return { data: [], error: 'Error interno del servidor' };
    }
}