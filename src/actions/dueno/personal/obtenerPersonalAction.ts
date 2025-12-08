'use server';

// Server Action: Obtener personal del restaurante con búsqueda
// Ubicación: app/(private)/dueno/personal/actions.ts

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { PerfilUsuario } from '@/src/types/personal';

export async function obtenerPersonalAction(busqueda?: string) {
    try {
        const supabase = await createSupabaseServerClient();

        // Verificar usuario actual
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            throw new Error('No autenticado');
        }

        // 1. Obtener todos los registros de restaurante_usuarios
        const { data: restauranteUsuarios, error: errorRestaurante, count } = await supabase
            .from('restaurante_usuarios')
            .select('id, rol, activo, creado_en, restaurante_id, usuario_id', { count: 'exact' })
            .order('creado_en', { ascending: false })
            .limit(1000);

        if (errorRestaurante) {
            console.error('Error de Supabase:', errorRestaurante);
            throw new Error(`Error al obtener personal: ${errorRestaurante.message}`);
        }

        if (!restauranteUsuarios || restauranteUsuarios.length === 0) {
            return {
                success: true,
                data: [],
                error: null,
                count: 0,
                totalCount: 0
            };
        }

        // Tipar correctamente los datos de Supabase
        type RestauranteUsuarioRow = {
            id: string;
            rol: string;
            activo: boolean;
            creado_en: string;
            restaurante_id: string;
            usuario_id: string;
        };

        type PerfilUsuarioRow = {
            id: string;
            nombre_completo: string;
            telefono: string | null;
            tipo: string;
        };

        const restauranteUsuariosTyped = restauranteUsuarios as RestauranteUsuarioRow[];

        // 2. Extraer IDs de usuarios
        const usuarioIds = restauranteUsuariosTyped.map(ru => ru.usuario_id);

        // 3. Obtener perfiles de esos usuarios
        const { data: perfiles, error: errorPerfiles } = await supabase
            .from('perfiles_usuario')
            .select('id, nombre_completo, telefono, tipo')
            .in('id', usuarioIds);

        if (errorPerfiles) {
            console.error('Error al obtener perfiles:', errorPerfiles);
            throw new Error(`Error al obtener perfiles: ${errorPerfiles.message}`);
        }

        const perfilesTyped = (perfiles || []) as PerfilUsuarioRow[];

        console.log('📊 Debug de datos:');
        console.log(`- Registros en restaurante_usuarios: ${restauranteUsuariosTyped.length}`);
        console.log(`- Usuario IDs solicitados: ${usuarioIds.length}`, usuarioIds);
        console.log(`- Perfiles obtenidos: ${perfilesTyped.length}`);
        console.log(`- IDs de perfiles obtenidos:`, perfilesTyped.map(p => p.id));

        // Identificar IDs faltantes
        const perfilIdsObtenidos = new Set(perfilesTyped.map(p => p.id));
        const idsFaltantes = usuarioIds.filter(id => !perfilIdsObtenidos.has(id));
        if (idsFaltantes.length > 0) {
            console.warn('⚠️ IDs sin perfil encontrado:', idsFaltantes);
        }

        // 4. Crear un mapa de perfiles por ID para búsqueda rápida
        const perfilesMap = new Map<string, PerfilUsuarioRow>(
            perfilesTyped.map(p => [p.id, p])
        );

        // 5. Combinar datos (NO eliminar duplicados porque pueden ser roles en diferentes restaurantes)
        const personalTransformado: PerfilUsuario[] = restauranteUsuariosTyped
            .map(ru => {
                const perfil = perfilesMap.get(ru.usuario_id);

                // Si no hay perfil, saltar
                if (!perfil) return null;

                return {
                    id: ru.usuario_id,
                    nombre_completo: perfil.nombre_completo,
                    tipo: ru.rol,
                    telefono: perfil.telefono || '',
                    creado_en: ru.creado_en,
                    restaurante_id: ru.restaurante_id,
                    activo: ru.activo
                };
            })
            .filter((p): p is PerfilUsuario => p !== null);

        console.log(`✅ Personal obtenido: ${personalTransformado.length} / Total en DB: ${count || 0}`);

        // 6. Aplicar filtro de búsqueda si existe
        if (busqueda && busqueda.trim() !== '') {
            const terminoBusqueda = busqueda.toLowerCase();
            const personalFiltrado = personalTransformado.filter(p =>
                p.nombre_completo.toLowerCase().includes(terminoBusqueda) ||
                (p.telefono && p.telefono.toLowerCase().includes(terminoBusqueda))
            );

            return {
                success: true,
                data: personalFiltrado,
                error: null,
                count: personalFiltrado.length,
                totalCount: count || 0
            };
        }

        return {
            success: true,
            data: personalTransformado,
            error: null,
            count: personalTransformado.length,
            totalCount: count || 0
        };
    } catch (error) {
        console.error('❌ Error en obtenerPersonalAction:', error);
        return {
            success: false,
            data: null,
            error: error instanceof Error ? error.message : 'Error interno',
            count: 0,
            totalCount: 0
        };
    }
}