// src/actions/dueno/restaurantes/obtenerRestaurantes.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';

// Define el tipo de respuesta
type ActionResponse = {
    success: boolean;
    data?: {
        id: string;
        nombre: string;
        slug: string;
        logo_url: string | null;
        direccion: string;
        telefono: string;
        esta_abierto: boolean;
        valor_envio_base: number;
        radio_entrega_metros: number;
        creado_en: string;
        actualizado_en: string;
    }[];
    error?: string;
};

export async function obtenerRestaurantes(): Promise<ActionResponse> {
    try {
        const supabase = await createSupabaseServerClient();

        // Verificar autenticación
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return { success: false, error: 'No autenticado' };
        }

        console.log('🔍 [ACTION] Obteniendo restaurantes para usuario:', { userId: user.id });

        const { data: restaurantes, error } = await supabase
            .from('restaurantes')
            .select(`
                id,
                nombre,
                slug,
                logo_url,
                direccion,
                telefono,
                esta_abierto,
                valor_envio_base,
                radio_entrega_metros,
                creado_en,
                actualizado_en
            `)
            .eq('dueno_id', user.id)
            .order('creado_en', { ascending: false });

        console.log('📊 [ACTION] Resultado de la consulta:', {
            cantidad: restaurantes?.length,
            error: error?.message
        });

        if (error) {
            console.error('❌ [ACTION] Error al obtener restaurantes:', error);
            return { success: false, error: 'Error al cargar los restaurantes' };
        }

        console.log('✅ [ACTION] Restaurantes obtenidos:', restaurantes?.length);

        // Asegurar que siempre retornamos un array
        return {
            success: true,
            data: restaurantes || []
        };

    } catch (error) {
        console.error('💥 [ACTION] Error inesperado:', error);
        return { success: false, error: 'Error inesperado al cargar los restaurantes' };
    }
}