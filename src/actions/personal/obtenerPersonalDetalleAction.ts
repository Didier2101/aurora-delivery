// src/actions/personal/obtenerPersonalDetalleAction.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import type {
    Personal,
    Entrega,
    OrdenAceptada,
    Propina,
    Estadisticas
} from '@/src/types/personal';

interface ObtenerPersonalDetalleResult {
    success: boolean;
    error?: string;
    data?: Personal;
}

export async function obtenerPersonalDetalle(
    personalId: string,
    duenoId: string
): Promise<ObtenerPersonalDetalleResult> {
    try {
        const supabase = await createSupabaseServerClient();

        const { data: personal, error: personalError } = await supabase
            .from('personal')
            .select(`
                *,
                restaurantes (
                    id,
                    nombre,
                    direccion,
                    telefono,
                    logo_url,
                    dueno_id
                ),
                entregas:entregas!entregas_repartidor_id_fkey (
                    id,
                    orden_id,
                    asignada_en,
                    recogida_en,
                    entregada_en,
                    estado,
                    notas,
                    ordenes (
                        id,
                        nombre_cliente,
                        telefono_cliente,
                        direccion_entrega,
                        total,
                        estado,
                        creada_en,
                        tipo
                    )
                ),
                ordenes_aceptadas:ordenes!ordenes_aceptada_por_fkey (
                    id,
                    nombre_cliente,
                    telefono_cliente,
                    direccion_entrega,
                    total,
                    estado,
                    tipo,
                    creada_en,
                    subtotal,
                    descuento,
                    costo_envio
                ),
                propinas:propinas!propinas_otorgada_a_fkey (
                    id,
                    monto,
                    metodo,
                    tipo,
                    creada_en,
                    ordenes (
                        id,
                        nombre_cliente,
                        total,
                        tipo
                    )
                )
            `)
            .eq('id', personalId)
            .single();

        if (personalError || !personal) {
            return {
                success: false,
                error: 'Personal no encontrado'
            };
        }

        // Verificar que el dueño tiene permisos sobre este personal
        if (personal.restaurantes?.dueno_id !== duenoId) {
            return {
                success: false,
                error: 'No tienes permisos para ver este personal'
            };
        }

        // Calcular estadísticas adicionales
        const estadisticas = calcularEstadisticas(personal);

        return {
            success: true,
            data: {
                ...personal,
                estadisticas
            }
        };
    } catch (error) {
        console.error('Error en obtenerPersonalDetalle:', error);
        return {
            success: false,
            error: 'Error interno del servidor'
        };
    }
}

function calcularEstadisticas(personal: Personal): Estadisticas {
    const stats: Estadisticas = {
        entregas: {
            total: 0,
            completadas: 0,
            enProceso: 0,
            canceladas: 0,
            tasaExito: 0,
            tiempoPromedioMinutos: 0
        },
        ordenes: {
            total: 0,
            porTipo: {
                domicilio: 0,
                mesa: 0
            },
            totalVentas: 0,
            ticketPromedio: 0
        },
        propinas: {
            total: 0,
            cantidad: 0,
            promedio: 0,
            porTipo: {
                efectivo: 0,
                tarjeta: 0,
                transferencia: 0
            }
        }
    };

    // Estadísticas de entregas (para repartidores)
    if (personal.entregas && personal.entregas.length > 0) {
        stats.entregas.total = personal.entregas.length;
        stats.entregas.completadas = personal.entregas.filter((e: Entrega) => e.estado === 'entregada').length;
        stats.entregas.enProceso = personal.entregas.filter((e: Entrega) =>
            e.estado === 'asignada' || e.estado === 'en_camino' || e.estado === 'recogida'
        ).length;

        stats.entregas.tasaExito = stats.entregas.total > 0
            ? Math.round((stats.entregas.completadas / stats.entregas.total) * 100)
            : 0;

        // Calcular tiempo promedio de entrega
        const tiemposEntrega = personal.entregas
            .filter((e: Entrega) => e.asignada_en && e.entregada_en)
            .map((e: Entrega) => {
                const inicio = new Date(e.asignada_en).getTime();
                const fin = new Date(e.entregada_en!).getTime();
                return (fin - inicio) / 1000 / 60; // minutos
            });

        if (tiemposEntrega.length > 0) {
            stats.entregas.tiempoPromedioMinutos = Math.round(
                tiemposEntrega.reduce((a: number, b: number) => a + b, 0) / tiemposEntrega.length
            );
        }
    }

    // Estadísticas de órdenes aceptadas (para administradores y meseros)
    if (personal.ordenes_aceptadas && personal.ordenes_aceptadas.length > 0) {
        stats.ordenes.total = personal.ordenes_aceptadas.length;

        personal.ordenes_aceptadas.forEach((orden: OrdenAceptada) => {
            if (orden.tipo === 'domicilio') {
                stats.ordenes.porTipo.domicilio++;
            } else if (orden.tipo === 'mesa') {
                stats.ordenes.porTipo.mesa++;
            }
            stats.ordenes.totalVentas += parseFloat(orden.total.toString());
        });

        stats.ordenes.ticketPromedio = stats.ordenes.total > 0
            ? Math.round(stats.ordenes.totalVentas / stats.ordenes.total)
            : 0;
    }

    // Estadísticas de propinas
    if (personal.propinas && personal.propinas.length > 0) {
        stats.propinas.cantidad = personal.propinas.length;

        personal.propinas.forEach((propina: Propina) => {
            const monto = parseFloat(propina.monto.toString());
            stats.propinas.total += monto;

            if (propina.metodo === 'efectivo') {
                stats.propinas.porTipo.efectivo += monto;
            } else if (propina.metodo === 'tarjeta') {
                stats.propinas.porTipo.tarjeta += monto;
            } else if (propina.metodo === 'transferencia') {
                stats.propinas.porTipo.transferencia += monto;
            }
        });

        stats.propinas.promedio = stats.propinas.cantidad > 0
            ? Math.round(stats.propinas.total / stats.propinas.cantidad)
            : 0;
    }

    return stats;
}