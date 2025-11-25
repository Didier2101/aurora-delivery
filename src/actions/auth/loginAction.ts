"use server";

import { z } from "zod";
import { LoginSchema } from "@/src/schemas/loginSchema";
import { createSupabaseServerClient } from "@/src/lib/supabase/server";

export async function loginAction(data: z.infer<typeof LoginSchema>) {
    const parsed = LoginSchema.safeParse(data);

    if (!parsed.success) {
        return { success: false, message: parsed.error.issues[0].message };
    }

    const { email, password } = parsed.data;
    const supabase = await createSupabaseServerClient();

    const { data: authData, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        return { success: false, message: "Credenciales incorrectas" };
    }

    const { data: perfil } = await supabase
        .from("personal")
        .select("rol")
        .eq("usuario_id", authData.user.id)
        .single();

    if (!perfil) {
        return { success: false, message: "No se encontró el perfil del usuario" };
    }

    return { success: true, rol: perfil.rol };
}