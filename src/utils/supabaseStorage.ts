// src/utils/supabaseStorage.ts
import { createBrowserClient } from '@supabase/ssr'

// Función existente para productos
export async function uploadProductImage(
    file: Blob,
    restauranteId: string,
    fileName: string
): Promise<{ success: boolean; url?: string; error?: string }> {
    try {
        const supabase = createBrowserClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        const fileExt = 'webp';
        const filePath = `${restauranteId}/${Date.now()}-${fileName}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from('productos')
            .upload(filePath, file, {
                cacheControl: '3600',
                upsert: false
            });

        if (uploadError) {
            console.error('Error subiendo imagen:', uploadError);
            return {
                success: false,
                error: 'Error al subir la imagen: ' + uploadError.message
            };
        }

        const { data: { publicUrl } } = supabase.storage
            .from('productos')
            .getPublicUrl(filePath);

        return {
            success: true,
            url: publicUrl
        };

    } catch (error) {
        console.error('Error en uploadProductImage:', error);
        return {
            success: false,
            error: 'Error interno al subir la imagen'
        };
    }
}

// NUEVA: Función para logos de restaurantes
export async function uploadRestaurantLogo(
    file: Blob,
    userId: string,
    fileName: string
): Promise<{ success: boolean; url?: string; error?: string }> {
    try {
        const supabase = createBrowserClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        const fileExt = 'webp';
        const filePath = `${userId}/${Date.now()}-${fileName}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from('restaurantes') // Bucket diferente para logos
            .upload(filePath, file, {
                cacheControl: '3600',
                upsert: false
            });

        if (uploadError) {
            console.error('Error subiendo logo:', uploadError);
            return {
                success: false,
                error: 'Error al subir el logo: ' + uploadError.message
            };
        }

        const { data: { publicUrl } } = supabase.storage
            .from('restaurantes')
            .getPublicUrl(filePath);

        return {
            success: true,
            url: publicUrl
        };

    } catch (error) {
        console.error('Error en uploadRestaurantLogo:', error);
        return {
            success: false,
            error: 'Error interno al subir el logo'
        };
    }
}