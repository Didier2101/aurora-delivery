// src/actions/productos/obtenerCategoriasAction.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import type { Categoria } from '@/src/types/producto';

interface ObtenerCategoriasResponse {
    success: boolean;
    error?: string;
    data?: Categoria[];
}

export async function obtenerCategoriasRestaurante(restauranteId: string): Promise<ObtenerCategoriasResponse> {
    try {
        const supabase = await createSupabaseServerClient();

        // Verificar autenticación
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            return {
                success: false,
                error: 'No autenticado'
            };
        }

        // Verificar permisos del administrador
        const { data: permiso } = await supabase
            .from('personal')
            .select('id')
            .eq('usuario_id', user.id)
            .eq('restaurante_id', restauranteId)
            .eq('rol', 'administrador')
            .eq('activo', true)
            .single();

        if (!permiso) {
            return {
                success: false,
                error: 'No tienes permisos para ver las categorías de este restaurante'
            };
        }

        // Obtener categorías del restaurante
        const { data: categorias, error: categoriasError } = await supabase
            .from('categorias')
            .select('*')
            .eq('restaurante_id', restauranteId)
            .eq('activa', true)
            .order('nombre');

        if (categoriasError) {
            console.error('Error obteniendo categorías:', categoriasError);
            return {
                success: false,
                error: 'Error al obtener las categorías: ' + categoriasError.message
            };
        }

        return {
            success: true,
            data: categorias || []
        };

    } catch (error) {
        console.error('Error en obtenerCategoriasRestaurante:', error);
        return {
            success: false,
            error: 'Error interno del servidor'
        };
    }
}