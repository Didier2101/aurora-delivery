// src/components/dueno/DashboardDueno.tsx
"use client";

import { FaStore } from "react-icons/fa";
import { formatDate } from "@/src/utils/fechas/dateFormatters";
import { useMetricasGenerales } from "@/src/hooks/dueno/useMetricasGenerales";
import { useRestaurantesConEstadisticas } from "@/src/hooks/dueno/useRestaurantesConEstadisticas";
import { useOrdenesRecientes } from "@/src/hooks/dueno/useOrdenesRecientes";

// Componentes shadcn/ui
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Tus componentes personalizados
import PageHeader from "@/src/components/ui/PageHeader";
import MetricsSection from "../ui/dashboard/MetricsSection";
import RestaurantesSection from "../ui/dashboard/RestaurantesSection";
import AccionesRapidasSection from "../ui/dashboard/AccionesRapidasSection";
import OrdenesSection from "../ui/dashboard/OrdenesSection";
import AlertasSection from "../ui/dashboard/AlertasSection";

export default function DashboardDueno() {
    const { metricas, loading: loadingMetricas } = useMetricasGenerales();
    const { restaurantes, loading: loadingRestaurantes } = useRestaurantesConEstadisticas();
    const { ordenes, loading: loadingOrdenes } = useOrdenesRecientes();

    const loading = loadingMetricas || loadingRestaurantes || loadingOrdenes;

    if (loading) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="space-y-1">
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-4 w-64" />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                    {[...Array(6)].map((_, i) => (
                        <Card key={i}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <Skeleton className="h-4 w-16" />
                                <Skeleton className="h-6 w-6 rounded-md" />
                            </CardHeader>
                            <CardContent>
                                <Skeleton className="h-7 w-12 mb-1" />
                                <Skeleton className="h-3 w-20" />
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-5 w-32" />
                        </CardHeader>
                        <CardContent>
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex items-center gap-3 mb-4">
                                    <Skeleton className="h-12 w-12 rounded-xl" />
                                    <div className="space-y-1 flex-1">
                                        <Skeleton className="h-4 w-24" />
                                        <Skeleton className="h-3 w-32" />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <Skeleton className="h-5 w-40" />
                            </CardHeader>
                            <CardContent>
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className="flex justify-between items-center mb-3">
                                        <Skeleton className="h-4 w-28" />
                                        <Skeleton className="h-4 w-16" />
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <Skeleton className="h-5 w-36" />
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-2">
                                {[...Array(4)].map((_, i) => (
                                    <Skeleton key={i} className="h-10 rounded-lg" />
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background p-6">
            {/* Header */}
            <PageHeader
                titulo="¡Bienvenido de vuelta! 👋"
                subtitulo={`Resumen general de tu negocio - ${formatDate.full()}`}
                icono={<FaStore className="text-2xl text-orange-600 dark:text-orange-400" />}
            />

            <div className="space-y-6">
                {/* Métricas Principales */}
                {metricas && <MetricsSection metricas={metricas} />}

                {/* Sección de Restaurantes y Órdenes */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <RestaurantesSection restaurantes={restaurantes} />

                    <div className="space-y-6">
                        <OrdenesSection ordenes={ordenes} />
                        <AccionesRapidasSection />
                    </div>
                </div>

                {/* Alertas del Sistema */}
                <AlertasSection metricas={metricas} restaurantes={restaurantes} />
            </div>
        </div>
    );
}