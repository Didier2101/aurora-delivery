// src/actions/dueno/obtenerMetricasGenerales.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';

export async function obtenerMetricasGenerales() {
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
            .select('id, nombre, esta_abierto, creado_en')
            .eq('dueno_id', user.id);

        if (restaurantesError) {
            return { success: false, error: 'Error al cargar restaurantes' };
        }

        const restaurantesIds = restaurantes?.map(r => r.id) || [];

        // Obtener órdenes de hoy
        const hoy = new Date().toISOString().split('T')[0];
        const { data: ordenesHoy, error: ordenesError } = await supabase
            .from('ordenes')
            .select('id, total, estado, creada_en')
            .in('restaurante_id', restaurantesIds)
            .gte('creada_en', `${hoy}T00:00:00`)
            .lte('creada_en', `${hoy}T23:59:59`);

        if (ordenesError) {
            return { success: false, error: 'Error al cargar órdenes' };
        }

        // Obtener órdenes pendientes
        const { data: ordenesPendientes, error: pendientesError } = await supabase
            .from('ordenes')
            .select('id')
            .in('restaurante_id', restaurantesIds)
            .in('estado', ['aceptada', 'preparando', 'en_camino']);

        if (pendientesError) {
            return { success: false, error: 'Error al cargar órdenes pendientes' };
        }

        // Obtener clientes únicos
        const { data: clientes, error: clientesError } = await supabase
            .from('ordenes')
            .select('cliente_id')
            .in('restaurante_id', restaurantesIds)
            .not('cliente_id', 'is', null);

        if (clientesError) {
            return { success: false, error: 'Error al cargar clientes' };
        }

        const clientesUnicos = new Set(clientes?.map(c => c.cliente_id)).size;

        // Cálculo de crecimiento (comparación con ayer)
        const ayer = new Date();
        ayer.setDate(ayer.getDate() - 1);
        const ayerStr = ayer.toISOString().split('T')[0];

        const { data: ordenesAyer, error: ayerError } = await supabase
            .from('ordenes')
            .select('id, total')
            .in('restaurante_id', restaurantesIds)
            .gte('creada_en', `${ayerStr}T00:00:00`)
            .lte('creada_en', `${ayerStr}T23:59:59`);

        if (ayerError) {
            return { success: false, error: 'Error al cargar órdenes de ayer' };
        }

        const ingresosHoy = ordenesHoy?.reduce((sum, orden) => sum + (orden.total || 0), 0) || 0;
        const ingresosAyer = ordenesAyer?.reduce((sum, orden) => sum + (orden.total || 0), 0) || 0;

        const crecimientoTotal = ingresosAyer > 0
            ? ((ingresosHoy - ingresosAyer) / ingresosAyer) * 100
            : 0;

        return {
            success: true,
            data: {
                totalRestaurantes: restaurantes?.length || 0,
                totalOrdenesHoy: ordenesHoy?.length || 0,
                totalIngresosHoy: ingresosHoy,
                crecimientoTotal: parseFloat(crecimientoTotal.toFixed(1)),
                ordenesPendientes: ordenesPendientes?.length || 0,
                clientesActivos: clientesUnicos
            }
        };

    } catch (error) {
        console.error('Error en obtenerMetricasGenerales:', error);
        return { success: false, error: 'Error inesperado' };
    }
}