// src/lib/supabase/admin.ts
import { createClient } from "@supabase/supabase-js";

// ⚠️ SOLO usar en Server Components o Server Actions
export const createSupabaseAdminClient = () => {
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
        throw new Error('SUPABASE_SERVICE_ROLE_KEY no está configurada');
    }

    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY, // ← Clave de servicio, NO la anon key
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false
            }
        }
    );
};