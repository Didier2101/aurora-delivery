// app/(private)/dueno/personal/[id]/page.tsx
import { createSupabaseServerClient } from '@/src/lib/supabase/server';
import { redirect } from 'next/navigation';
import PersonalDetalle from '@/src/components/personal/PersonalDetalle';

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function PersonalDetallePage({ params }: PageProps) {
    const supabase = await createSupabaseServerClient();

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect('/login');
    }

    const { id } = await params;

    return <PersonalDetalle personalId={id} duenoId={user.id} />;
}