// src/components/Auth/LogoutButton.tsx
'use client';

import { useRouter } from 'next/navigation';
import { supabase } from '@/src/lib/supabase/client'; // Importa tu cliente moderno

export function LogoutButton() {
    const router = useRouter();
    // Usa el cliente que ya tienes definido
    // const supabase = useSupabase(); // O impórtalo directamente como arriba

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.refresh();
        router.push('/');
    };

    return (
        <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
            Cerrar Sesión
        </button>
    );
}