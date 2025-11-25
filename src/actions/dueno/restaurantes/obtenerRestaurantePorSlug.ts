// src/actions/restaurantes/obtenerRestaurantePorSlug.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export async function obtenerRestaurantePorSlug(slug: string) {
    try {
        const supabase = await createSupabaseServerClient();

        console.log('🔍 [ACTION] Obteniendo restaurante completo con métricas por slug:', { slug });

        // 1. Obtener datos básicos del restaurante
        const { data: restaurante, error } = await supabase
            .from('restaurantes')
            .select(`
                *,
                horarios_restaurante (*),
                configuraciones_restaurante (*),
                categorias (*),
                productos (
                    *,
                    categoria:categorias (*),
                    producto_ingredientes (
                        *,
                        ingrediente:ingredientes (*)
                    ),
                    producto_opciones (
                        *,
                        grupo:opciones_grupo (
                            *,
                            opciones_item (*)
                        )
                    )
                ),
                personal (*),
                promociones (*),
                opciones_grupo (
                    *,
                    opciones_item (*)
                )
            `)
            .eq('slug', slug)
            .single();

        if (error || !restaurante) {
            console.error('❌ [ACTION] Error al obtener restaurante:', error);
            return { success: false, error: 'Restaurante no encontrado' };
        }

        // 2. Obtener métricas básicas de ventas
        const metricas = await obtenerMetricasBasicas(supabase, restaurante.id);

        console.log('✅ [ACTION] Restaurante completo encontrado:', {
            id: restaurante.id,
            nombre: restaurante.nombre,
            slug: restaurante.slug,
            metricas
        });

        return {
            success: true,
            data: {
                restaurante,
                metricas
            }
        };

    } catch (error) {
        console.error('💥 [ACTION] Error inesperado:', error);
        return { success: false, error: 'Error al cargar el restaurante' };
    }
}

// Función para obtener métricas básicas
async function obtenerMetricasBasicas(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>, restauranteId: string) {
    const hoy = new Date().toISOString().split('T')[0];

    try {
        // Ventas de hoy
        const { data: ventasHoy } = await supabase
            .from('ordenes')
            .select('total')
            .eq('restaurante_id', restauranteId)
            .gte('creada_en', `${hoy}T00:00:00`)
            .lte('creada_en', `${hoy}T23:59:59`)
            .neq('estado', 'cancelada');

        // Total de órdenes de hoy
        const { data: ordenesHoy } = await supabase
            .from('ordenes')
            .select('id')
            .eq('restaurante_id', restauranteId)
            .gte('creada_en', `${hoy}T00:00:00`)
            .lte('creada_en', `${hoy}T23:59:59`)
            .neq('estado', 'cancelada');

        // Órdenes pendientes
        const { data: ordenesPendientes } = await supabase
            .from('ordenes')
            .select('id')
            .eq('restaurante_id', restauranteId)
            .in('estado', ['aceptada', 'preparando', 'en_camino']);

        // Total de órdenes (histórico)
        const { data: totalOrdenes } = await supabase
            .from('ordenes')
            .select('id')
            .eq('restaurante_id', restauranteId)
            .neq('estado', 'cancelada');

        // Calcular métricas
        const ventasHoyTotal = ventasHoy?.reduce((sum: number, orden: { total?: number }) => sum + (orden.total || 0), 0) || 0;
        const totalOrdenesCount = totalOrdenes?.length || 0;
        const ordenesHoyCount = ordenesHoy?.length || 0;
        const promedioTicket = ordenesHoyCount > 0 ? ventasHoyTotal / ordenesHoyCount : 0;

        return {
            ventasHoy: ventasHoyTotal,
            ordenesHoy: ordenesHoyCount,
            ordenesPendientes: ordenesPendientes?.length || 0,
            totalOrdenes: totalOrdenesCount,
            promedioTicket: Math.round(promedioTicket),
            rating: 4.5 // Podemos calcular esto después si tenemos tabla de reseñas
        };
    } catch (error) {
        console.error('Error obteniendo métricas:', error);
        return {
            ventasHoy: 0,
            ordenesHoy: 0,
            ordenesPendientes: 0,
            totalOrdenes: 0,
            promedioTicket: 0,
            rating: 0
        };
    }
}