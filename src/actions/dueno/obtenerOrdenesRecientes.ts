// src/actions/dueno/obtenerOrdenesRecientes.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export async function obtenerOrdenesRecientes() {
    try {
        const supabase = await createSupabaseServerClient();

        // Verificar autenticación
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return { success: false, error: 'No autenticado' };
        }

        // Primero obtener los restaurantes del dueño
        const { data: restaurantes, error: restaurantesError } = await supabase
            .from('restaurantes')
            .select('id')
            .eq('dueno_id', user.id);

        if (restaurantesError) {
            return { success: false, error: 'Error al cargar restaurantes' };
        }

        const restaurantesIds = restaurantes?.map(r => r.id) || [];

        if (restaurantesIds.length === 0) {
            return { success: true, data: [] };
        }

        // Obtener órdenes recientes de los restaurantes del dueño
        const { data: ordenes, error: ordenesError } = await supabase
            .from('ordenes')
            .select(`
                id,
                restaurante_id,
                nombre_cliente,
                total,
                estado,
                creada_en,
                restaurantes (
                    id,
                    nombre
                )
            `)
            .in('restaurante_id', restaurantesIds)
            .order('creada_en', { ascending: false })
            .limit(10);

        if (ordenesError) {
            console.error('Error al cargar órdenes:', ordenesError);
            return { success: false, error: 'Error al cargar órdenes' };
        }

        // Formatear las órdenes - manejar que restaurantes es un array
        const ordenesFormateadas = ordenes?.map(orden => {
            // restaurantes viene como array, tomamos el primer elemento
            const restaurante = Array.isArray(orden.restaurantes)
                ? orden.restaurantes[0]
                : orden.restaurantes;

            return {
                id: orden.id,
                restaurante: restaurante?.nombre || 'Restaurante no encontrado',
                restauranteId: orden.restaurante_id,
                cliente: orden.nombre_cliente,
                total: orden.total || 0,
                estado: orden.estado,
                tiempo: calcularTiempoTranscurrido(orden.creada_en)
            };
        }) || [];

        console.log('✅ Órdenes recientes cargadas:', ordenesFormateadas.length);

        return {
            success: true,
            data: ordenesFormateadas
        };

    } catch (error) {
        console.error('Error en obtenerOrdenesRecientes:', error);
        return { success: false, error: 'Error inesperado al cargar las órdenes' };
    }
}

function calcularTiempoTranscurrido(fecha: string): string {
    const ahora = new Date();
    const fechaOrden = new Date(fecha);
    const diffMs = ahora.getTime() - fechaOrden.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) {
        return 'Ahora';
    } else if (diffMins < 60) {
        return `${diffMins} min`;
    } else {
        const diffHours = Math.floor(diffMins / 60);
        return `${diffHours} h`;
    }
}