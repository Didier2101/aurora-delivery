// src/actions/dueno/personal/crearPersonalAction.ts
'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { createSupabaseAdminClient } from '@/src/lib/supabase/admin';
import { crearPersonalSchema, type CrearPersonalInput } from '@/src/schemas/personal/crearPersonalSchema';
import { revalidatePath } from 'next/cache';

interface CrearPersonalResult {
    success: boolean;
    data?: {
        userId: string;
        restauranteUsuarioIds: string[];
    };
    error?: string;
    fieldErrors?: Record<string, string>;
}

export async function crearPersonalAction(input: CrearPersonalInput): Promise<CrearPersonalResult> {
    try {
        const supabase = await createSupabaseServerClient();
        const supabaseAdmin = createSupabaseAdminClient();

        // Validar entrada
        const validacion = crearPersonalSchema.safeParse(input);

        if (!validacion.success) {
            const fieldErrors: Record<string, string> = {};
            validacion.error.issues.forEach((issue) => {
                if (issue.path[0]) {
                    fieldErrors[issue.path[0].toString()] = issue.message;
                }
            });

            return {
                success: false,
                error: 'Datos inválidos',
                fieldErrors,
            };
        }

        // Verificar autenticación
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return {
                success: false,
                error: 'Usuario no autenticado',
            };
        }

        // Verificar que todos los restaurantes pertenecen al dueño
        const { data: restaurantes, error: restaurantesError } = await supabase
            .from('restaurantes')
            .select('id')
            .in('id', validacion.data.restaurantesIds)
            .eq('dueno_id', user.id);

        if (restaurantesError) {
            console.error('Error verificando restaurantes:', restaurantesError);
            return {
                success: false,
                error: 'Error al verificar los restaurantes',
            };
        }

        if (!restaurantes || restaurantes.length !== validacion.data.restaurantesIds.length) {
            return {
                success: false,
                error: 'Algunos restaurantes no existen o no tienes permisos sobre ellos',
            };
        }

        let newUserId: string;
        let isNewUser = false;

        // Verificar si es usuario existente o nuevo
        if (validacion.data.usuarioExistenteId) {
            // Usuario existente - validar que existe
            const { data: existingUser, error: userError } = await supabase
                .from('perfiles_usuario')
                .select('id')
                .eq('id', validacion.data.usuarioExistenteId)
                .single();

            if (userError || !existingUser) {
                return {
                    success: false,
                    error: 'Usuario no encontrado',
                };
            }

            newUserId = validacion.data.usuarioExistenteId;
        } else {
            // Crear nuevo usuario
            if (!validacion.data.password) {
                return {
                    success: false,
                    error: 'La contraseña es requerida para nuevos usuarios',
                    fieldErrors: { password: 'La contraseña es requerida' },
                };
            }

            // Crear usuario en auth.users usando admin client
            const { data: adminClient, error: createUserError } = await supabaseAdmin.auth.admin.createUser({
                email: validacion.data.email,
                password: validacion.data.password,
                email_confirm: true,
            });

            if (createUserError) {
                console.error('Error creando usuario en auth:', createUserError);

                // Mensajes más específicos según el error
                let errorMessage = 'Error al crear usuario';

                // Verificar por código de error (más confiable)
                if ('code' in createUserError && createUserError.code === 'email_exists') {
                    errorMessage = 'El email ya está registrado';
                }
                // Fallback: verificar por mensaje
                else if (createUserError.message.includes('already registered') ||
                    createUserError.message.includes('already been registered')) {
                    errorMessage = 'El email ya está registrado';
                } else if (createUserError.message.includes('invalid')) {
                    errorMessage = 'Email o contraseña inválidos';
                } else if (createUserError.message.includes('weak')) {
                    errorMessage = 'La contraseña es muy débil';
                } else {
                    errorMessage = `Error: ${createUserError.message}`;
                }

                return {
                    success: false,
                    error: errorMessage,
                    fieldErrors: { email: errorMessage }, // También agregar a fieldErrors para el campo de email
                };
            }

            if (!adminClient.user) {
                return {
                    success: false,
                    error: 'No se pudo crear el usuario',
                };
            }

            newUserId = adminClient.user.id;
            isNewUser = true;

            // Crear perfil de usuario
            const { error: perfilError } = await supabase
                .from('perfiles_usuario')
                .insert({
                    id: newUserId,
                    tipo: validacion.data.rol,
                    nombre_completo: validacion.data.nombreCompleto,
                    telefono: validacion.data.telefono,
                });

            if (perfilError) {
                console.error('Error creando perfil:', perfilError);
                // Rollback: eliminar usuario creado
                await supabaseAdmin.auth.admin.deleteUser(newUserId);

                return {
                    success: false,
                    error: 'Error al crear el perfil del usuario',
                };
            }
        }

        // Verificar si el usuario ya está asignado a alguno de los restaurantes
        const { data: asignacionesExistentes } = await supabase
            .from('restaurante_usuarios')
            .select('restaurante_id')
            .eq('usuario_id', newUserId)
            .in('restaurante_id', validacion.data.restaurantesIds);

        const restaurantesYaAsignados = asignacionesExistentes?.map(a => a.restaurante_id) || [];
        const restaurantesNuevos = validacion.data.restaurantesIds.filter(
            id => !restaurantesYaAsignados.includes(id)
        );

        if (restaurantesNuevos.length === 0) {
            return {
                success: false,
                error: 'El usuario ya está asignado a todos los restaurantes seleccionados',
            };
        }

        // Crear relaciones restaurante-usuario para cada restaurante
        const asignaciones = restaurantesNuevos.map(restauranteId => ({
            restaurante_id: restauranteId,
            usuario_id: newUserId,
            rol: validacion.data.rol,
            activo: validacion.data.activo,
            permisos: validacion.data.permisos || {},
        }));

        const { data: restauranteUsuarios, error: relacionError } = await supabase
            .from('restaurante_usuarios')
            .insert(asignaciones)
            .select('id');

        if (relacionError) {
            console.error('Error creando relaciones:', relacionError);

            // Rollback: eliminar perfil y usuario si es nuevo
            if (isNewUser) {
                await supabase.from('perfiles_usuario').delete().eq('id', newUserId);
                await supabaseAdmin.auth.admin.deleteUser(newUserId);
            }

            return {
                success: false,
                error: 'Error al asignar el usuario a los restaurantes',
            };
        }

        // Revalidar páginas relacionadas
        revalidatePath('/dueno/personal');
        validacion.data.restaurantesIds.forEach(restauranteId => {
            revalidatePath(`/dueno/restaurantes/${restauranteId}/personal`);
        });

        return {
            success: true,
            data: {
                userId: newUserId,
                restauranteUsuarioIds: restauranteUsuarios?.map(ru => ru.id) || [],
            },
        };
    } catch (error) {
        console.error('Error inesperado creando personal:', error);
        return {
            success: false,
            error: 'Error al procesar la solicitud',
        };
    }
}