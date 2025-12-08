// src/schemas/personal/crearPersonalSchema.ts
import { z } from 'zod';
import { ROLES } from '@/src/constants/roles';

// Roles válidos para asignar personal (excluimos DUENO y CLIENTE)
const ROLES_PERSONAL = [
    ROLES.ADMINISTRADOR,
    ROLES.CAJERO,
    ROLES.MESERO,
    ROLES.COCINERO,
    ROLES.REPARTIDOR,
] as const;

export const crearPersonalSchema = z.object({
    email: z
        .string()
        .min(1, 'El email es obligatorio')
        .email('Email inválido'),

    password: z
        .string()
        .min(6, 'La contraseña debe tener al menos 6 caracteres')
        .max(100, 'La contraseña es demasiado larga')
        .optional(), // Opcional para usuarios existentes

    nombreCompleto: z
        .string()
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(100, 'El nombre es demasiado largo')
        .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El nombre solo puede contener letras y espacios'),

    telefono: z
        .string()
        .min(7, 'El teléfono debe tener al menos 7 dígitos')
        .max(15, 'El teléfono es demasiado largo')
        .regex(/^\+?[0-9\s-]+$/, 'Teléfono inválido'),

    rol: z.union([
        z.literal(ROLES.ADMINISTRADOR),
        z.literal(ROLES.CAJERO),
        z.literal(ROLES.MESERO),
        z.literal(ROLES.COCINERO),
        z.literal(ROLES.REPARTIDOR),
    ]),

    restaurantesIds: z
        .array(z.string().uuid('Restaurante inválido'))
        .min(1, 'Debe seleccionar al menos un restaurante')
        .max(50, 'No puede seleccionar más de 50 restaurantes'),

    activo: z.boolean(),

    permisos: z.record(z.string(), z.boolean()),

    usuarioExistenteId: z.string().uuid().optional(), // Para asignar usuario existente
});

export type CrearPersonalInput = z.infer<typeof crearPersonalSchema>;

// Tipo para roles de personal (sin dueno ni cliente)
export type RolPersonal = typeof ROLES_PERSONAL[number];

// Roles disponibles para asignar
export const ROLES_DISPONIBLES: RolPersonal[] = [...ROLES_PERSONAL];

// Descripción de cada rol
export const ROLES_DESCRIPCIONES: Record<RolPersonal, string> = {
    [ROLES.ADMINISTRADOR]: 'Gestión completa del restaurante',
    [ROLES.CAJERO]: 'Manejo de pagos y cierres de caja',
    [ROLES.MESERO]: 'Toma de órdenes presenciales',
    [ROLES.COCINERO]: 'Gestión de órdenes en cocina',
    [ROLES.REPARTIDOR]: 'Entrega de domicilios',
};

// Re-exportar las labels del archivo de constantes
export { ROLE_LABELS as ROLES_LABELS } from '@/src/constants/roles';