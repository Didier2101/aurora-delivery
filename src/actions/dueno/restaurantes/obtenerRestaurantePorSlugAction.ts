// src/actions/dueno/restaurantes/obtenerRestaurantePorSlugAction.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import type {
    RestauranteDetalle,
    ObtenerRestaurantePorSlugResponse,
    HorarioRestaurante,
    CategoriaRestaurante,
    PersonalRestaurante,
    EstadisticasRestaurante,
    OrdenReciente,
    ProductoMasVendido,
    RolesPersonal
} from '@/src/types/restaurante-por-slug';

export async function obtenerRestaurantePorSlug(
    slug: string
): Promise<ObtenerRestaurantePorSlugResponse> {
    try {
        const supabase = await createSupabaseServerClient();

        // 1. Obtener el usuario actual
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            return { data: null, error: 'No autenticado' };
        }

        // 2. Obtener el restaurante por slug y verificar propiedad
        const { data: restaurante, error: restauranteError } = await supabase
            .from('restaurantes')
            .select('*')
            .eq('slug', slug)
            .eq('dueno_id', user.id)
            .single();

        if (restauranteError || !restaurante) {
            return { data: null, error: 'Restaurante no encontrado o no autorizado' };
        }

        // 3. Obtener horarios del restaurante
        const { data: horarios } = await supabase
            .from('horarios_restaurante')
            .select('*')
            .eq('restaurante_id', restaurante.id)
            .order('dia');

        // 4. Obtener categorías del restaurante (solo información básica)
        const { data: categoriasData } = await supabase
            .from('categorias')
            .select('id, nombre, descripcion, activa')
            .eq('restaurante_id', restaurante.id)
            .eq('activa', true);

        // Obtener conteo de productos por categoría
        const categoriasConConteo = await Promise.all(
            (categoriasData || []).map(async (categoria) => {
                const { count } = await supabase
                    .from('productos')
                    .select('*', { count: 'exact', head: true })
                    .eq('categoria_id', categoria.id)
                    .eq('activo', true);

                return {
                    ...categoria,
                    productos_count: count || 0
                };
            })
        );

        // 5. Obtener personal del restaurante
        const { data: personal } = await supabase
            .from('personal')
            .select('id, nombre, rol, telefono, activo')
            .eq('restaurante_id', restaurante.id)
            .eq('activo', true);

        // 6. Obtener restaurante_usuarios para verificar roles
        const { data: restauranteUsuarios } = await supabase
            .from('restaurante_usuarios')
            .select('rol')
            .eq('restaurante_id', restaurante.id)
            .eq('activo', true);

        // 7. Calcular estadísticas
        const hoy = new Date();
        const inicioHoy = new Date(hoy.setHours(0, 0, 0, 0)).toISOString();
        const finHoy = new Date(hoy.setHours(23, 59, 59, 999)).toISOString();

        // Órdenes totales
        const { count: totalOrdenes } = await supabase
            .from('ordenes')
            .select('*', { count: 'exact', head: true })
            .eq('restaurante_id', restaurante.id)
            .neq('estado', 'cancelada');

        // Órdenes hoy
        const { count: ordenesHoy } = await supabase
            .from('ordenes')
            .select('*', { count: 'exact', head: true })
            .eq('restaurante_id', restaurante.id)
            .gte('creada_en', inicioHoy)
            .lte('creada_en', finHoy)
            .neq('estado', 'cancelada');

        // Órdenes pendientes
        const { count: ordenesPendientes } = await supabase
            .from('ordenes')
            .select('*', { count: 'exact', head: true })
            .eq('restaurante_id', restaurante.id)
            .in('estado', ['pendiente', 'aceptada', 'preparando', 'en_camino']);

        // Órdenes recientes (últimas 5)
        const { data: ordenesRecientesData } = await supabase
            .from('ordenes')
            .select(`
        id,
        nombre_cliente,
        tipo,
        estado,
        total,
        creada_en
      `)
            .eq('restaurante_id', restaurante.id)
            .order('creada_en', { ascending: false })
            .limit(5);

        // Obtener conteo de productos para cada orden
        const ordenesRecientesConConteo = await Promise.all(
            (ordenesRecientesData || []).map(async (orden) => {
                const { count } = await supabase
                    .from('orden_detalles')
                    .select('*', { count: 'exact', head: true })
                    .eq('orden_id', orden.id);

                return {
                    ...orden,
                    productos_count: count || 0
                };
            })
        );

        // Ventas totales
        const { data: ventasData } = await supabase
            .from('ordenes')
            .select('total')
            .eq('restaurante_id', restaurante.id)
            .neq('estado', 'cancelada');

        // Ventas hoy
        const { data: ventasHoyData } = await supabase
            .from('ordenes')
            .select('total')
            .eq('restaurante_id', restaurante.id)
            .gte('creada_en', inicioHoy)
            .lte('creada_en', finHoy)
            .neq('estado', 'cancelada');

        // Productos más vendidos (simplificado)
        // Primero obtenemos todas las órdenes de la última semana
        const semanaPasada = new Date();
        semanaPasada.setDate(semanaPasada.getDate() - 7);

        const { data: ordenesSemana } = await supabase
            .from('ordenes')
            .select('id')
            .eq('restaurante_id', restaurante.id)
            .gte('creada_en', semanaPasada.toISOString())
            .neq('estado', 'cancelada');

        // Si hay órdenes, obtenemos los detalles
        let productosMasVendidos: ProductoMasVendido[] = [];

        if (ordenesSemana && ordenesSemana.length > 0) {
            const ordenIds = ordenesSemana.map(o => o.id);

            // Obtenemos los detalles de las órdenes
            const { data: detallesData } = await supabase
                .from('orden_detalles')
                .select('producto_id, cantidad, nombre_producto')
                .in('orden_id', ordenIds);

            // Procesamos para contar productos
            if (detallesData) {
                const productosMap = new Map<string, { cantidad: number, nombre: string }>();

                detallesData.forEach(detalle => {
                    const current = productosMap.get(detalle.producto_id) || { cantidad: 0, nombre: detalle.nombre_producto };
                    productosMap.set(detalle.producto_id, {
                        cantidad: current.cantidad + detalle.cantidad,
                        nombre: detalle.nombre_producto
                    });
                });

                // Convertimos a array y ordenamos por cantidad
                productosMasVendidos = Array.from(productosMap.entries())
                    .map(([id, data]) => ({
                        id,
                        nombre: data.nombre,
                        cantidad: data.cantidad,
                        porcentaje: 0 // Podríamos calcular esto después
                    }))
                    .sort((a, b) => b.cantidad - a.cantidad)
                    .slice(0, 5);
            }
        }

        // 8. Preparar datos de estadísticas
        const ventasTotales = ventasData?.reduce((sum, orden) => sum + orden.total, 0) || 0;
        const ventasHoy = ventasHoyData?.reduce((sum, orden) => sum + orden.total, 0) || 0;
        const promedioTicket = totalOrdenes && totalOrdenes > 0 ? ventasTotales / totalOrdenes : 0;

        // Contar roles del personal
        const rolesCount: RolesPersonal = {
            dueño: 0,
            administrador: 0,
            cajero: 0,
            mesero: 0,
            cocinero: 0,
            repartidor: 0
        };

        restauranteUsuarios?.forEach(usuario => {
            const rol = usuario.rol as keyof RolesPersonal;
            if (rolesCount.hasOwnProperty(rol)) {
                rolesCount[rol]++;
            }
        });

        // Contar productos activos
        const { count: productosActivos } = await supabase
            .from('productos')
            .select('*', { count: 'exact', head: true })
            .eq('restaurante_id', restaurante.id)
            .eq('activo', true);

        const estadisticas: EstadisticasRestaurante = {
            total_ordenes: totalOrdenes || 0,
            ordenes_hoy: ordenesHoy || 0,
            ordenes_pendientes: ordenesPendientes || 0,
            ventas_totales: ventasTotales,
            ventas_hoy: ventasHoy,
            promedio_ticket: promedioTicket,
            clientes_activos: 0, // Podríamos calcular esto después
            productos_activos: productosActivos || 0,
            ordenes_recientes: ordenesRecientesConConteo.map((orden): OrdenReciente => ({
                id: orden.id,
                cliente_nombre: orden.nombre_cliente,
                tipo: orden.tipo,
                estado: orden.estado,
                total: orden.total,
                creada_en: orden.creada_en,
                productos_count: orden.productos_count
            })),
            productos_mas_vendidos: productosMasVendidos,
            roles_personal: rolesCount
        };

        // 9. Preparar datos finales
        const restauranteDetalle: RestauranteDetalle = {
            ...restaurante,
            horarios: (horarios || []).map((h): HorarioRestaurante => ({
                id: h.id,
                dia: h.dia,
                hora_apertura: h.hora_apertura,
                hora_cierre: h.hora_cierre,
                activo: h.activo
            })),
            categorias: categoriasConConteo.map((c): CategoriaRestaurante => ({
                id: c.id,
                nombre: c.nombre,
                descripcion: c.descripcion,
                activa: c.activa,
                productos_count: c.productos_count
            })),
            personal: (personal || []).map((p): PersonalRestaurante => ({
                id: p.id,
                nombre: p.nombre,
                rol: p.rol,
                telefono: p.telefono,
                activo: p.activo
            })),
            estadisticas
        };

        return { data: restauranteDetalle, error: null };

    } catch (error) {
        console.error('Error obteniendo restaurante por slug:', error);
        return { data: null, error: 'Error interno del servidor' };
    }
}