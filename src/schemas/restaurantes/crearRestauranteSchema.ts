import { z } from 'zod';

export const crearRestauranteSchema = z.object({
    nombre: z.string()
        .min(2, 'El nombre debe tener al menos 2 caracteres')
        .max(100, 'El nombre no puede tener más de 100 caracteres'),
    slug: z.string()
        .min(2, 'El slug debe tener al menos 2 caracteres')
        .max(50, 'El slug no puede tener más de 50 caracteres')
        .regex(/^[a-z0-9-]+$/, 'El slug solo puede contener letras minúsculas, números y guiones')
        .trim(),
    direccion: z.string()
        .min(5, 'La dirección debe tener al menos 5 caracteres')
        .max(200, 'La dirección no puede tener más de 200 caracteres')
        .trim(),
    telefono: z.string()
        .min(7, 'El teléfono debe tener al menos 7 caracteres')
        .max(20, 'El teléfono no puede tener más de 20 caracteres')
        .trim(),
    lat: z.number()
        .min(-90, 'La latitud debe ser mayor o igual a -90')
        .max(90, 'La latitud debe ser menor o igual a 90')
        .optional()
        .nullable(),
    lng: z.number()
        .min(-180, 'La longitud debe ser mayor o igual a -180')
        .max(180, 'La longitud debe ser menor o igual a 180')
        .optional()
        .nullable(),
    valor_envio_base: z.number()
        .min(0, 'El valor base de envío no puede ser negativo'),
    distancia_base_km: z.number()
        .min(0.1, 'La distancia base debe ser al menos 0.1 km')
        .max(50, 'La distancia base no puede ser mayor a 50 km'),
    valor_km_adicional: z.number()
        .min(0, 'El valor por km adicional no puede ser negativo'),
    radio_entrega_metros: z.number()
        .min(500, 'El radio de entrega debe ser al menos 500 metros')
        .max(50000, 'El radio de entrega no puede ser mayor a 50 km'),
});

export type CrearRestauranteInput = z.infer<typeof crearRestauranteSchema>;