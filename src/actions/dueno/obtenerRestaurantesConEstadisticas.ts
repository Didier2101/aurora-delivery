// src/actions/dueno/obtenerRestaurantesConEstadisticas.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export async function obtenerRestaurantesConEstadisticas() {
    try {
        const supabase = await createSupabaseServerClient();

        // Verificar autenticación
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return { success: false, error: 'No autenticado' };
        }

        // Obtener restaurantes del dueño
        const { data: restaurantes, error: restaurantesError } = await supabase
            .from('restaurantes')
            .select('id, nombre, slug, logo_url, direccion, telefono, esta_abierto, valor_envio_base, radio_entrega_metros, creado_en')
            .eq('dueno_id', user.id)
            .order('creado_en', { ascending: false });

        if (restaurantesError) {
            return { success: false, error: 'Error al cargar restaurantes' };
        }

        // Obtener estadísticas para cada restaurante
        const restaurantesConStats = await Promise.all(
            (restaurantes || []).map(async (restaurante) => {
                const hoy = new Date().toISOString().split('T')[0];

                // Órdenes de hoy
                const { data: ordenesHoy } = await supabase
                    .from('ordenes')
                    .select('id, total')
                    .eq('restaurante_id', restaurante.id)
                    .gte('creada_en', `${hoy}T00:00:00`)
                    .lte('creada_en', `${hoy}T23:59:59`);

                // Órdenes pendientes
                const { data: ordenesPendientes } = await supabase
                    .from('ordenes')
                    .select('id')
                    .eq('restaurante_id', restaurante.id)
                    .in('estado', ['aceptada', 'preparando', 'en_camino']);

                const ingresosHoy = ordenesHoy?.reduce((sum, orden) => sum + (orden.total || 0), 0) || 0;

                return {
                    ...restaurante,
                    ordenesHoy: ordenesHoy?.length || 0,
                    ingresosHoy,
                    ordenesPendientes: ordenesPendientes?.length || 0,
                    rating: 4.5, // Temporal
                    crecimiento: 0, // Temporal
                    tipo: "Restaurante" // Temporal
                };
            })
        );

        return {
            success: true,
            data: restaurantesConStats
        };

    } catch (error) {
        console.error('Error en obtenerRestaurantesConEstadisticas:', error);
        return { success: false, error: 'Error inesperado' };
    }
}