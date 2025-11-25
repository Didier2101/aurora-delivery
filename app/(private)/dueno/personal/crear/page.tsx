// app/(private)/dueno/personal/crear/page.tsx
import { CrearPersonal } from '@/src/components/personal/CrearPersonal';
import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function CrearPersonalPage() {
    const supabase = await createSupabaseServerClient();

    // Verificar autenticación y obtener usuario
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect('/login');
    }

    // Obtener restaurantes del dueño
    const { data: restaurantes, error: restaurantesError } = await supabase
        .from('restaurantes')
        .select('id, nombre, direccion, telefono')
        .eq('dueno_id', user.id);

    if (restaurantesError) {
        console.error('Error obteniendo restaurantes:', restaurantesError);
    }

    return (


        <CrearPersonal
            restaurantes={restaurantes || []}
            duenoId={user.id}
        />


    );
}