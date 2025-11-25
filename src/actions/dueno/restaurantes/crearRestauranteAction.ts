// app/actions/restaurantes/crearRestauranteAction.ts

'use server';

import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { CrearRestauranteInputExtendido } from '@/src/schemas/restaurantes/crear-restaurante-schema';
import { generarSlugUnico } from '@/src/utils/restaurantes/slug';

type ActionResponse = {
    success: boolean;
    data?: {
        id: string;
        nombre: string;
        slug: string;
    };
    error?: string;
};

export async function crearRestaurante(
    input: CrearRestauranteInputExtendido,
    logoFile?: File | null
): Promise<ActionResponse> {

    try {
        const supabase = await createSupabaseServerClient();

        // 1. Verificar autenticación
        const { data: { user }, error: authError } = await supabase.auth.getUser();


        if (authError || !user) {
            return {
                success: false,
                error: 'No estás autenticado. Por favor inicia sesión.',
            };
        }

        // 2. Subir logo a Supabase Storage (si existe)
        let logoUrl: string | null = null;

        if (logoFile) {


            const fileExt = logoFile.name.split('.').pop();
            const fileName = `${user.id}/${Date.now()}.${fileExt}`;

            try {
                // Convertir File a ArrayBuffer para Supabase
                const arrayBuffer = await logoFile.arrayBuffer();
                const fileBuffer = new Uint8Array(arrayBuffer);


                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from('restaurantes')
                    .upload(fileName, fileBuffer, {
                        contentType: logoFile.type,
                        upsert: false,
                    });

                if (uploadError) {

                    return {
                        success: false,
                        error: 'Error al subir el logo. Intenta con otra imagen.',
                    };
                }


                // Obtener URL pública
                const { data: urlData } = supabase.storage
                    .from('restaurantes')
                    .getPublicUrl(uploadData.path);

                logoUrl = urlData.publicUrl;

            } catch (uploadCatchError) {
                console.error('Error al procesar el logo:', uploadCatchError);
                return {
                    success: false,
                    error: 'Error al procesar el logo.',
                };
            }
        }



        const slugFinal = await generarSlugUnico(supabase, input.nombre, input.slug);



        const { data: restaurante, error: insertError } = await supabase
            .from('restaurantes')
            .insert({
                dueno_id: user.id,
                nombre: input.nombre,
                slug: slugFinal,
                telefono: input.telefono,
                direccion: input.direccion,
                logo_url: logoUrl,
                lat: input.lat,
                lng: input.lng,
                valor_envio_base: input.valor_envio_base,
                distancia_base_km: input.distancia_base_km,
                valor_km_adicional: input.valor_km_adicional,
                radio_entrega_metros: input.radio_entrega_metros,
                esta_abierto: true,
            })
            .select('id, nombre, slug')
            .single();

        if (insertError) {


            if (insertError.code === '23505') {
                return {
                    success: false,
                    error: 'Ya existe un restaurante con ese slug.',
                };
            }

            return {
                success: false,
                error: 'Error al crear el restaurante.',
            };
        }



        const horariosExpandidos = input.horarios.flatMap((rango) =>
            rango.dias.map((dia) => ({
                restaurante_id: restaurante.id,
                dia,
                hora_apertura: rango.hora_apertura,
                hora_cierre: rango.hora_cierre,
                activo: rango.activo,
            }))
        );

        const { error: horariosError } = await supabase
            .from('horarios_restaurante')
            .insert(horariosExpandidos);

        if (horariosError) {
            console.error('Error al insertar horarios:', horariosError);
            return {
                success: false,
                error: 'Error al crear los horarios del restaurante.',
            };
        }

        // 6. Crear configuraciones iniciales
        console.log('⚙️ [SERVER_ACTION] Creando configuraciones iniciales...');

        const { error: configError } = await supabase.from('configuraciones_restaurante').insert([
            {
                restaurante_id: restaurante.id,
                clave: 'notificaciones_activas',
                valor: { email: true, sms: false },
            },
            {
                restaurante_id: restaurante.id,
                clave: 'tiempo_preparacion_promedio',
                valor: { minutos: 30 },
            },
        ]);

        if (configError) {
            console.error('Error al insertar configuraciones:', configError);
            return {
                success: false,
                error: 'Error al crear las configuraciones del restaurante.',
            };
        }

        return {
            success: true,
            data: {
                id: restaurante.id,
                nombre: restaurante.nombre,
                slug: restaurante.slug,
            },
        };

    } catch (error) {
        console.error('Error inesperado al crear restaurante:', error);
        return {
            success: false,
            error: 'Ocurrió un error inesperado al crear el restaurante.',
        };
    }
}

// Verificar disponibilidad de slug
export async function verificarSlugDisponible(slug: string): Promise<{ disponible: boolean }> {

    try {
        if (!slug || slug.length < 3) {
            return { disponible: false };
        }

        const supabase = await createSupabaseServerClient();

        const { data, error } = await supabase
            .from('restaurantes')
            .select('id')
            .eq('slug', slug)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                // PGRST116 = no rows returned (slug disponible)
                return { disponible: true };
            }


            return { disponible: false };
        }

        return { disponible: !data };

    } catch (error) {
        console.error('Error al verificar disponibilidad del slug:', error);
        return { disponible: false };
    }
}