// src/actions/loginAction.ts - VERSIÓN SIMPLIFICADA
"use server";

import { z } from "zod";
import { LoginSchema } from "@/src/schemas/auth/loginSchema";
import { createSupabaseServerClient } from "@/src/lib/supabase/server";

export async function loginAction(data: z.infer<typeof LoginSchema>) {
    console.log("🔐 [LOGIN] Iniciando proceso de login");

    const parsed = LoginSchema.safeParse(data);

    if (!parsed.success) {
        console.error("❌ [LOGIN] Validación fallida:", parsed.error.issues);
        return { success: false, message: parsed.error.issues[0].message };
    }

    const { email, password } = parsed.data;
    console.log("📧 [LOGIN] Email:", email);

    const supabase = await createSupabaseServerClient();

    // Intentar login
    const { data: authData, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.error("❌ [LOGIN] Error de autenticación:", error.message);
        return { success: false, message: "Credenciales incorrectas" };
    }

    console.log("✅ [LOGIN] Autenticación exitosa");
    console.log("👤 [LOGIN] Usuario ID:", authData.user.id);

    // SOLO OBTENER DATOS BÁSICOS DEL PERFIL
    const { data: perfilUsuario, error: perfilError } = await supabase
        .from("perfiles_usuario")
        .select("tipo, nombre_completo")
        .eq("id", authData.user.id)
        .single();

    if (perfilError || !perfilUsuario) {
        console.error("❌ [LOGIN] Error obteniendo perfil usuario:", perfilError);
        return { success: false, message: "Perfil de usuario no encontrado" };
    }

    console.log("✅ [LOGIN] Perfil obtenido:", perfilUsuario);

    // Datos mínimos para el frontend
    const userData = {
        id: authData.user.id,
        email: authData.user.email!,
        nombre: perfilUsuario.nombre_completo,
        tipo: perfilUsuario.tipo
        // ❌ NO incluimos restaurantes aquí
    };

    console.log("🎉 [LOGIN] Login completado exitosamente");
    return {
        success: true,
        user: userData
    };
}