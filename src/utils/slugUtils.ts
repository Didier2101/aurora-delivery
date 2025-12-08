// src/lib/utils/slugUtils.ts
import { SupabaseClient } from '@supabase/supabase-js';

/**
 * Genera un slug a partir de un texto
 */
export function generateSlug(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove accents
        .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
        .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
        .substring(0, 50);
}

/**
 * Genera un slug único verificando contra la base de datos
 */
export async function generateUniqueSlug(
    text: string,
    supabase: SupabaseClient,
    table: string = 'restaurantes',
    slugField: string = 'slug'
): Promise<string> {
    const baseSlug = generateSlug(text);
    let finalSlug = baseSlug;
    let counter = 1;

    // Verificar si el slug ya existe
    while (true) {
        const { data, error } = await supabase
            .from(table)
            .select(slugField)
            .eq(slugField, finalSlug)
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 = no encontrado
            throw new Error(`Error verificando slug: ${error.message}`);
        }

        // Si no existe, retornar el slug
        if (!data) {
            return finalSlug;
        }

        // Si existe, agregar contador
        counter++;
        finalSlug = `${baseSlug}-${counter}`;

        // Prevenir loops infinitos (máximo 100 intentos)
        if (counter > 100) {
            throw new Error('No se pudo generar un slug único después de 100 intentos');
        }
    }
}

/**
 * Valida que un slug sea válido
 */
export function validateSlug(slug: string): { isValid: boolean; error?: string } {
    if (slug.length < 2) {
        return {
            isValid: false,
            error: 'El slug debe tener al menos 2 caracteres'
        };
    }

    if (slug.length > 50) {
        return {
            isValid: false,
            error: 'El slug no puede tener más de 50 caracteres'
        };
    }

    if (!/^[a-z0-9-]+$/.test(slug)) {
        return {
            isValid: false,
            error: 'El slug solo puede contener letras minúsculas, números y guiones'
        };
    }

    if (slug.startsWith('-') || slug.endsWith('-')) {
        return {
            isValid: false,
            error: 'El slug no puede empezar ni terminar con guiones'
        };
    }

    if (/-{2,}/.test(slug)) {
        return {
            isValid: false,
            error: 'El slug no puede tener guiones consecutivos'
        };
    }

    return { isValid: true };
}

/**
 * Función completa para generar y validar slug de restaurante
 */
export async function generateRestaurantSlug(
    nombre: string,
    supabase: SupabaseClient
): Promise<string> {
    const slug = generateSlug(nombre);
    const validation = validateSlug(slug);

    if (!validation.isValid) {
        throw new Error(validation.error);
    }

    return await generateUniqueSlug(nombre, supabase, 'restaurantes', 'slug');
}