// Schema para validar los parámetros de búsqueda de personal
// Ubicación: app/(private)/dueno/personal/schemas/obtenerPersonalSchema.ts

import { z } from 'zod';

export const obtenerPersonalSchema = z.object({
    tipo: z.enum([
        'dueno',
        'administrador',
        'empleado',
        'mesero',
        'cocinero',
        'repartidor',
        'cajero',
        'cliente',
        ''  // Para permitir vacío
    ]).optional(),
    restaurante_id: z.string().uuid('ID de restaurante inválido').optional(),
    busqueda: z.string().min(1, 'Mínimo 1 carácter').optional().or(z.literal('')),
    limit: z.number().min(1).max(100).default(20),
    offset: z.number().min(0).default(0),
});

export type ObtenerPersonalInput = z.infer<typeof obtenerPersonalSchema>;