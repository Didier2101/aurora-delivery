// src/actions/personal/obtenerPersonalAction.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import type { Personal } from '@/src/types/personal';
import type { PersonalDB } from '@/src/types/supabase';

export async function obtenerPersonal(duenoId: string) {
    try {
        const supabase = await createSupabaseServerClient();

        // Obtener restaurantes del dueño
        const { data: restaurantes, error: restaurantesError } = await supabase
            .from('restaurantes')
            .select('id')
            .eq('dueno_id', duenoId);

        if (restaurantesError || !restaurantes?.length) {
            return {
                success: false,
                error: 'No se encontraron restaurantes',
                data: []
            };
        }

        const restauranteIds = restaurantes.map(r => r.id);

        // Obtener personal de los restaurantes del dueño
        const { data: personal, error: personalError } = await supabase
            .from('personal')
            .select(`
                id,
                usuario_id,
                restaurante_id,
                rol,
                nombre,
                telefono,
                activo,
                esta_en_reparto,
                creado_en,
                restaurantes (
                    id,
                    nombre,
                    direccion,
                    telefono
                )
            `)
            .in('restaurante_id', restauranteIds)
            .order('creado_en', { ascending: false });

        if (personalError) {
            console.error('Error obteniendo personal:', personalError);
            return {
                success: false,
                error: 'Error al obtener el personal: ' + personalError.message,
                data: []
            };
        }

        // Type assertion seguro
        const personalData = personal as unknown as PersonalDB[];

        // Transformar los datos de forma type-safe
        const personalTransformado: Personal[] = personalData.map((p: PersonalDB) => ({
            id: p.id,
            usuario_id: p.usuario_id,
            restaurante_id: p.restaurante_id,
            rol: p.rol as Personal['rol'],
            nombre: p.nombre,
            telefono: p.telefono,
            activo: p.activo,
            esta_en_reparto: p.esta_en_reparto,
            creado_en: p.creado_en,
            restaurante: p.restaurantes?.[0] ? {
                id: p.restaurantes[0].id,
                nombre: p.restaurantes[0].nombre,
                direccion: p.restaurantes[0].direccion,
                telefono: p.restaurantes[0].telefono
            } : undefined
        }));

        return {
            success: true,
            data: personalTransformado
        };
    } catch (error) {
        console.error('Error en obtenerPersonal:', error);
        return {
            success: false,
            error: 'Error interno del servidor',
            data: []
        };
    }
}