// app/(private)/dueno/restaurantes/[slug]/dashboard/page.tsx
import { notFound } from 'next/navigation';
import RestauranteDetalle from '@/src/components/dueno/restaurantes/RestauranteDetalle';

interface RestauranteDashboardPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function RestauranteDashboardPage({ params }: RestauranteDashboardPageProps) {
    const { slug } = await params;

    if (!slug) {
        notFound();
    }

    return <RestauranteDetalle slug={slug} />;
}