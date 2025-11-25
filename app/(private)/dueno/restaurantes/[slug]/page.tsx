// app/(private)/dueno/restaurantes/[slug]/page.tsx
"use client";

import { RestauranteDashboardCompleto } from "@/src/components/dueno/restaurantes/RestauranteDashboardCompleto";
import { useRestaurantePorSlug } from "@/src/hooks/dueno/restaurantes/useRestaurantePorSlug";
import { useParams } from "next/navigation";

export default function RestauranteSlugPage() {
    const params = useParams();
    const slug = params.slug as string;

    const { data, loading, error } = useRestaurantePorSlug(slug);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Cargando restaurante...</div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-red-600 text-lg">
                    {error || "Restaurante no encontrado"}
                </div>
            </div>
        );
    }

    return <RestauranteDashboardCompleto restaurante={data} />;
}