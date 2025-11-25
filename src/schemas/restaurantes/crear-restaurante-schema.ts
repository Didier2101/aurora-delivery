// src/schemas/restaurantes/crear-restaurante-schema-extendido.ts

import { z } from "zod";

// Schema para un rango de horarios
const horarioSchema = z.object({
    dias: z.array(z.string()).min(1, "Debes seleccionar al menos un día"),
    hora_apertura: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Formato de hora inválido (HH:MM)"),
    hora_cierre: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Formato de hora inválido (HH:MM)"),
    activo: z.boolean().default(true),
});

export const crearRestauranteSchemaExtendido = z.object({
    nombre: z
        .string()
        .min(3, "El nombre debe tener al menos 3 caracteres")
        .max(100, "El nombre no puede exceder 100 caracteres"),

    slug: z
        .string()
        .min(3, "El slug debe tener al menos 3 caracteres")
        .max(50, "El slug no puede exceder 50 caracteres")
        .regex(/^[a-z0-9-]+$/, "El slug solo puede contener letras minúsculas, números y guiones"),

    telefono: z
        .string()
        .min(10, "El teléfono debe tener al menos 10 dígitos")
        .max(20, "El teléfono no puede exceder 20 caracteres"),

    direccion: z
        .string()
        .min(10, "La dirección debe tener al menos 10 caracteres")
        .max(200, "La dirección no puede exceder 200 caracteres"),

    lat: z.number().nullable(),
    lng: z.number().nullable(),

    // Configuración de envío
    valor_envio_base: z.number().min(0, "El valor debe ser mayor o igual a 0").default(2000),
    distancia_base_km: z.number().min(0.1, "La distancia debe ser mayor a 0").default(1),
    valor_km_adicional: z.number().min(0, "El valor debe ser mayor o igual a 0").default(2000),
    radio_entrega_metros: z.number().min(100, "El radio mínimo es 100 metros").default(5000),

    // Horarios flexibles
    horarios: z.array(horarioSchema).min(1, "Debes configurar al menos un horario"),
});

export type CrearRestauranteInputExtendido = z.infer<typeof crearRestauranteSchemaExtendido>;
export type CrearRestauranteFormValues = z.input<typeof crearRestauranteSchemaExtendido>;