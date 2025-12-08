// src/lib/utils/imageUtils.ts
import { SupabaseClient } from '@supabase/supabase-js';

/**
 * Convierte una imagen a formato WebP y la optimiza
 */
export async function processImageToWebP(
    file: File,
    maxWidth: number = 1200,
    quality: number = 0.8
): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        if (!ctx) {
            reject(new Error('No se pudo obtener el contexto del canvas'));
            return;
        }

        img.onload = () => {
            // Calcular nuevas dimensiones manteniendo aspect ratio
            let { width, height } = img;

            if (width > maxWidth) {
                height = (height * maxWidth) / width;
                width = maxWidth;
            }

            canvas.width = width;
            canvas.height = height;

            // Dibujar imagen redimensionada
            ctx.drawImage(img, 0, 0, width, height);

            // Convertir a WebP
            canvas.toBlob(
                (blob) => {
                    if (blob) {
                        resolve(blob);
                    } else {
                        reject(new Error('No se pudo convertir la imagen a WebP'));
                    }
                },
                'image/webp',
                quality
            );
        };

        img.onerror = () => reject(new Error('Error al cargar la imagen'));
        img.src = URL.createObjectURL(file);
    });
}

/**
 * Sube una imagen a Supabase Storage y retorna la URL pública
 */
export async function uploadImageToSupabase(
    file: File,
    bucket: string,
    folder: string = 'restaurantes',
    supabase: SupabaseClient
): Promise<string> {
    try {
        // Procesar imagen a WebP
        const webpBlob = await processImageToWebP(file);
        const webpFile = new File([webpBlob], `${Date.now()}.webp`, {
            type: 'image/webp'
        });

        // Generar nombre único para el archivo
        const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 15)}.webp`;

        // Subir a Supabase Storage
        const { data, error } = await supabase.storage
            .from(bucket)
            .upload(fileName, webpFile, {
                cacheControl: '3600',
                upsert: false
            });

        if (error) {
            throw new Error(`Error al subir imagen: ${error.message}`);
        }

        if (!data) {
            throw new Error('No se recibieron datos al subir la imagen');
        }

        // Obtener URL pública
        const { data: { publicUrl } } = supabase.storage
            .from(bucket)
            .getPublicUrl(fileName);

        return publicUrl;

    } catch (error) {
        console.error('Error en uploadImageToSupabase:', error);
        throw error;
    }
}

/**
 * Valida que el archivo sea una imagen válida
 */
export function validateImageFile(file: File): { isValid: boolean; error?: string } {
    // Validar tipo de archivo
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!validTypes.includes(file.type)) {
        return {
            isValid: false,
            error: 'Formato de imagen no válido. Use JPEG, PNG, WebP o GIF.'
        };
    }

    // Validar tamaño (máximo 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB en bytes
    if (file.size > maxSize) {
        return {
            isValid: false,
            error: 'La imagen es demasiado grande. Máximo 5MB permitido.'
        };
    }

    return { isValid: true };
}

/**
 * Función completa para manejar upload de imagen de restaurante
 */
export async function handleRestaurantImageUpload(
    file: File,
    supabase: SupabaseClient,
    restaurantId?: string
): Promise<string> {
    // Validar archivo
    const validation = validateImageFile(file);
    if (!validation.isValid) {
        throw new Error(validation.error);
    }

    // Crear folder específico si hay restaurantId
    const folder = restaurantId
        ? `restaurantes/${restaurantId}`
        : 'restaurantes/temp';

    // Subir imagen
    const imageUrl = await uploadImageToSupabase(
        file,
        'restaurantes', // nombre del bucket
        folder,
        supabase
    );

    return imageUrl;
}