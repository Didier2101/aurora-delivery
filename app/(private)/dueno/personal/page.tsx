// app/(private)/dueno/personal/equipo/page.tsx
import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { redirect } from 'next/navigation';
import Equipocompleto from '@/src/components/personal/Equipocompleto';

export default async function EquipoCompletoPage() {
    const supabase = await createSupabaseServerClient();

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect('/login');
    }

    return <Equipocompleto duenoId={user.id} />;
}