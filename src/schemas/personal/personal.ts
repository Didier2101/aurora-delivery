// src/schemas/personal.ts
import { z } from 'zod';
import { ROLES } from '@/src/constants/roles';

export const createPersonalSchema = z.object({
    nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    telefono: z.string().min(10, 'El teléfono debe tener al menos 10 caracteres'),
    rol: z.enum([ROLES.ADMINISTRADOR, ROLES.REPARTIDOR, ROLES.MESERO]),
    restaurante_id: z.string().uuid('ID de restaurante inválido'),
    activo: z.boolean().default(true),
    esta_en_reparto: z.boolean().default(false),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type CreatePersonalInput = z.infer<typeof createPersonalSchema>;
export type CreatePersonalFormValues = z.input<typeof createPersonalSchema>;