// app/(private)/dueno/personal/crear/page.tsx
import type { Metadata } from 'next';
import CrearPersonal from '@/src/components/dueno/personal/CrearPersonal';

export const metadata: Metadata = {
    title: 'Crear Personal | Aurora Delivery',
    description: 'Registra un nuevo miembro del personal y asígnalo a un restaurante',
};

export default function PersonalNuevoPage() {
    return <CrearPersonal />;
}