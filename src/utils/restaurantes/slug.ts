// src/utils/restaurantes/slug.ts
import { SupabaseClient } from '@supabase/supabase-js';

export async function slugExiste(
    supabase: SupabaseClient,
    slug: string
): Promise<boolean> {
    const { data } = await supabase
        .from('restaurantes')
        .select('id')
        .eq('slug', slug)
        .single();

    return !!data;
}

export async function generarSlugUnico(
    supabase: SupabaseClient,
    nombre: string,
    slugSugerido?: string
): Promise<string> {
    const slug = slugSugerido || nombre
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    let contador = 1;
    let slugFinal = slug;

    while (await slugExiste(supabase, slugFinal)) {
        slugFinal = `${slug}-${contador}`;
        contador++;
    }

    return slugFinal;
}