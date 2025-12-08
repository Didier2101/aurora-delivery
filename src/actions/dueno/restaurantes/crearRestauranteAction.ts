'use server';

import { crearRestauranteSchema } from '@/src/schemas/restaurantes/crearRestauranteSchema';
import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { generateRestaurantSlug } from '@/src/utils/slugUtils';
import { getCoordinatesFromAddress } from '@/src/utils/locationUtils';
import type { SupabaseClient } from '@supabase/supabase-js';

interface CrearRestauranteResult {
    success: boolean;
    error?: string;
    restauranteId?: string;
    restauranteSlug?: string;
}

// Tipo para el cliente de Supabase
type SupabaseClientWithStorage = SupabaseClient;

export async function crearRestauranteAction(
    formData: FormData
): Promise<CrearRestauranteResult> {
    const supabase: SupabaseClientWithStorage = await createSupabaseServerClient();

    try {
        // Obtener el usuario actual
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            return {
                success: false,
                error: 'Debes estar autenticado para crear un restaurante'
            };
        }

        // Obtener datos básicos del formulario
        const nombre = formData.get('nombre') as string;
        const slugInput = formData.get('slug') as string;
        const direccion = formData.get('direccion') as string;
        const telefono = formData.get('telefono') as string;
        const latInput = formData.get('lat') as string;
        const lngInput = formData.get('lng') as string;

        // Validar campos requeridos
        if (!nombre || !direccion || !telefono) {
            return {
                success: false,
                error: 'Nombre, dirección y teléfono son campos requeridos'
            };
        }

        // Generar slug único si no se proporcionó uno
        let slugFinal = slugInput;
        if (!slugInput || slugInput.trim() === '') {
            try {
                slugFinal = await generateRestaurantSlug(nombre, supabase);
            } catch (slugError) {
                console.error('Error generando slug:', slugError);
                return {
                    success: false,
                    error: 'Error al generar el slug automáticamente. Por favor ingresa uno manualmente.'
                };
            }
        }

        // Procesar coordenadas
        let lat: number | undefined;
        let lng: number | undefined;

        // Si se proporcionaron coordenadas manualmente
        if (latInput && lngInput) {
            lat = parseFloat(latInput);
            lng = parseFloat(lngInput);
        } else {
            // Intentar obtener coordenadas de la dirección usando Google Maps
            try {
                const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
                if (apiKey) {
                    const coordenadas = await getCoordinatesFromAddress(direccion, apiKey);
                    lat = coordenadas.lat;
                    lng = coordenadas.lng;
                    console.log('Coordenadas obtenidas automáticamente:', { lat, lng });
                }
            } catch (geoError) {
                console.warn('No se pudieron obtener las coordenadas de la dirección:', geoError);
                // Continuar sin coordenadas, no es crítico
            }
        }

        // Validar datos del formulario con Zod
        const rawData = {
            nombre: nombre.trim(),
            slug: slugFinal.trim(),
            direccion: direccion.trim(),
            telefono: telefono.trim(),
            lat,
            lng,
            valor_envio_base: Number(formData.get('valor_envio_base') || 2000),
            distancia_base_km: Number(formData.get('distancia_base_km') || 1),
            valor_km_adicional: Number(formData.get('valor_km_adicional') || 2000),
            radio_entrega_metros: Number(formData.get('radio_entrega_metros') || 5000),
        };

        const validatedData = crearRestauranteSchema.parse(rawData);

        // Verificar si el slug ya existe (doble verificación)
        const { data: slugExists, error: slugError } = await supabase
            .from('restaurantes')
            .select('id')
            .eq('slug', validatedData.slug)
            .single();

        if (slugError && slugError.code !== 'PGRST116') {
            console.error('Error verificando slug:', slugError);
            return {
                success: false,
                error: 'Error al verificar disponibilidad del slug'
            };
        }

        if (slugExists) {
            // Generar un nuevo slug único si el anterior ya existe
            try {
                validatedData.slug = await generateRestaurantSlug(nombre, supabase);
            } catch (slugError) {
                console.error('Error generando slug alternativo:', slugError);
                return {
                    success: false,
                    error: 'El slug ya existe y no se pudo generar uno alternativo. Por favor elige otro slug.'
                };
            }
        }

        // Crear el restaurante
        const { data: restaurante, error: restauranteError } = await supabase
            .from('restaurantes')
            .insert({
                dueno_id: user.id,
                nombre: validatedData.nombre,
                slug: validatedData.slug,
                direccion: validatedData.direccion,
                telefono: validatedData.telefono,
                lat: validatedData.lat,
                lng: validatedData.lng,
                valor_envio_base: validatedData.valor_envio_base,
                distancia_base_km: validatedData.distancia_base_km,
                valor_km_adicional: validatedData.valor_km_adicional,
                radio_entrega_metros: validatedData.radio_entrega_metros,
                esta_abierto: true,
                creado_en: new Date().toISOString(),
                actualizado_en: new Date().toISOString(),
            })
            .select('id, slug, nombre')
            .single();

        if (restauranteError) {
            console.error('Error creando restaurante:', restauranteError);

            // Manejar errores específicos
            if (restauranteError.code === '23505') { // Violación de unique constraint
                return {
                    success: false,
                    error: 'Ya existe un restaurante con ese nombre o slug. Por favor elige otro.'
                };
            }

            return {
                success: false,
                error: `Error al crear el restaurante: ${restauranteError.message}`
            };
        }

        // Crear relación en restaurante_usuarios
        const { error: usuarioError } = await supabase
            .from('restaurante_usuarios')
            .insert({
                restaurante_id: restaurante.id,
                usuario_id: user.id,
                rol: 'dueño',
                activo: true,
                permisos: {
                    gestionar_restaurante: true,
                    gestionar_menu: true,
                    gestionar_empleados: true,
                    ver_reportes: true,
                    gestionar_pedidos: true,
                    configurar_horarios: true,
                },
                creado_en: new Date().toISOString(),
            });

        if (usuarioError) {
            console.error('Error creando relación usuario-restaurante:', usuarioError);
            // Revertir la creación del restaurante
            await supabase.from('restaurantes').delete().eq('id', restaurante.id);
            return {
                success: false,
                error: 'Error al asignar permisos de dueño'
            };
        }

        // Manejar upload de imagen si se proporcionó
        const imagenFile = formData.get('imagen') as File;
        if (imagenFile && imagenFile.size > 0) {
            try {
                const { handleRestaurantImageUpload } = await import('@/src/utils/imageUtils');
                const imagenUrl = await handleRestaurantImageUpload(imagenFile, supabase, restaurante.id);

                // Actualizar el restaurante con la URL de la imagen
                const { error: updateError } = await supabase
                    .from('restaurantes')
                    .update({
                        logo_url: imagenUrl,
                        actualizado_en: new Date().toISOString()
                    })
                    .eq('id', restaurante.id);

                if (updateError) {
                    console.error('Error actualizando logo del restaurante:', updateError);
                    // No fallar la creación si hay error con la imagen
                } else {
                    console.log('Logo del restaurante actualizado correctamente');
                }

            } catch (imageError) {
                console.error('Error subiendo imagen:', imageError);
                // No fallar la creación si hay error con la imagen
            }
        }

        // Crear configuraciones por defecto
        const { error: configError } = await supabase
            .from('configuraciones_restaurante')
            .insert([
                {
                    restaurante_id: restaurante.id,
                    clave: 'notificaciones_pedidos',
                    valor: true
                },
                {
                    restaurante_id: restaurante.id,
                    clave: 'notificaciones_entregas',
                    valor: true
                },
                {
                    restaurante_id: restaurante.id,
                    clave: 'modo_oscuro',
                    valor: false
                },
                {
                    restaurante_id: restaurante.id,
                    clave: 'idioma',
                    valor: 'es'
                }
            ]);

        if (configError) {
            console.error('Error creando configuraciones por defecto:', configError);
            // No es crítico, continuar
        }

        // Revalidar paths
        revalidatePath('/dueno/restaurantes');
        revalidatePath('/dueno/dashboard');
        revalidatePath('/dueno/restaurantes/[slug]', 'page');

        console.log('Restaurante creado exitosamente:', {
            id: restaurante.id,
            slug: restaurante.slug,
            nombre: restaurante.nombre
        });

        return {
            success: true,
            restauranteId: restaurante.id,
            restauranteSlug: restaurante.slug
        };

    } catch (error) {
        console.error('Error en crearRestauranteAction:', error);

        if (error instanceof z.ZodError) {
            const firstIssue = error.issues[0];
            return {
                success: false,
                error: firstIssue?.message || 'Datos del formulario inválidos'
            };
        }

        const errorMessage = error instanceof Error
            ? error.message
            : 'Error interno del servidor. Por favor intenta nuevamente.';

        return {
            success: false,
            error: errorMessage
        };
    }
}