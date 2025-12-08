import { z } from "zod";

export const LoginSchema = z.object({
    email: z
        .string()
        .min(1, "El correo es obligatorio")
        .email("Formato de correo inválido"),
    password: z
        .string()
        .min(6, "Debe tener al menos 6 caracteres"),
});

export type LoginData = z.infer<typeof LoginSchema>;
