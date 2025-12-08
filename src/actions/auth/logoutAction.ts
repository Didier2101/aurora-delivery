// src/actions/logoutAction.ts
"use server";

import { createSupabaseServerClient } from "@/src/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function logoutAction() {
    console.log("🚪 [LOGOUT] Cerrando sesión");

    const supabase = await createSupabaseServerClient();

    try {
        // Cerrar sesión directamente
        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error("❌ [LOGOUT] Error:", error.message);
            return { success: false, message: "Error al cerrar sesión" };
        }

        console.log("✅ [LOGOUT] Sesión cerrada");

        // Revalidar y redirigir
        revalidatePath("/", "layout");
        redirect("/");

    } catch (error) {
        console.error("❌ [LOGOUT] Error inesperado:", error);
        return { success: false, message: "Error inesperado" };
    }
}