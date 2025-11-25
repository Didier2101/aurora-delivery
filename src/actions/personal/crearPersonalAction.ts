// src/actions/personal/crearPersonalAction.ts
'use server';

import { z } from 'zod';
import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { createSupabaseAdminClient } from '@/src/lib/supabase/admin'; // ← ESTE ES CLAVE
import { CreatePersonalInput, createPersonalSchema } from '@/src/schemas/personal/personal';
import { revalidatePath } from 'next/cache';

export async function createPersonal(data: CreatePersonalInput, duenoId: string) {
    try {
        // Validar los datos
        const validatedData = createPersonalSchema.parse(data);

        // Crear clientes - IMPORTANTE: usar admin para auth
        const supabase = await createSupabaseServerClient();
        const supabaseAdmin = await createSupabaseAdminClient(); // ← CLIENTE ADMIN

        // Verificar que el dueño tiene permisos sobre el restaurante
        const { data: restaurante, error: restauranteError } = await supabase
            .from('restaurantes')
            .select('id, dueno_id, nombre')
            .eq('id', validatedData.restaurante_id)
            .eq('dueno_id', duenoId)
            .single();

        if (restauranteError || !restaurante) {
            return {
                success: false,
                error: 'No tienes permisos para agregar personal a este restaurante',
            };
        }

        // Crear usuario en Auth CON CLIENTE ADMIN
        const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
            email: validatedData.email,
            password: validatedData.password,
            // REMOVIDO: email_confirm: true, ← No tienes esto configurado
            user_metadata: {
                nombre: validatedData.nombre,
                telefono: validatedData.telefono,
                rol: validatedData.rol,
                restaurante_id: validatedData.restaurante_id,
                restaurante_nombre: restaurante.nombre,
            },
        });

        if (authError) {
            console.error('Error creando usuario auth:', authError);
            return {
                success: false,
                error: 'Error al crear el usuario: ' + authError.message,
            };
        }

        if (!authData.user) {
            return {
                success: false,
                error: 'Error al crear el usuario - sin datos de usuario',
            };
        }

        // Crear registro en la tabla personal
        const { error: personalError } = await supabase
            .from('personal')
            .insert({
                usuario_id: authData.user.id,
                restaurante_id: validatedData.restaurante_id,
                rol: validatedData.rol,
                nombre: validatedData.nombre,
                telefono: validatedData.telefono,
                activo: validatedData.activo,
                esta_en_reparto: validatedData.esta_en_reparto,
            });

        if (personalError) {
            // Revertir: eliminar el usuario de auth creado
            await supabaseAdmin.auth.admin.deleteUser(authData.user.id);

            console.error('Error creando personal:', personalError);
            return {
                success: false,
                error: 'Error al crear el registro del personal: ' + personalError.message,
            };
        }

        revalidatePath('/dueno/personal');
        return {
            success: true,
            message: 'Personal creado exitosamente',
            data: {
                userId: authData.user.id,
                nombre: validatedData.nombre,
                email: validatedData.email,
                rol: validatedData.rol,
            }
        };
    } catch (error) {
        console.error('Error en createPersonal:', error);

        if (error instanceof z.ZodError) {
            return {
                success: false,
                error: 'Datos inválidos: ' + (error.issues[0]?.message ?? 'Error de validación'),
            };
        }

        return {
            success: false,
            error: 'Error interno del servidor: ' + (error instanceof Error ? error.message : 'Error desconocido'),
        };
    }
}