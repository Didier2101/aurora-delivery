// src/components/dueno/restaurantes/ListaRestaurantes.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { FaStore, FaPlus, FaMapMarkerAlt, FaPhone, FaMoneyBillWave, FaRuler, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { useRestaurantes } from "@/src/hooks/dueno/restaurantes/useRestaurantes";

// Componentes shadcn/ui - AHORA CON LA RUTA CORRECTA
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

// Tus componentes personalizados
import PageHeader from "../../ui/PageHeader";
import EmptyState from "../../ui/EmptyState";
import MetricCard from "../../ui/dashboard/MetricCard";

export default function ListaRestaurantes() {
    const { restaurantes, loading, error } = useRestaurantes();

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 p-6">
                <PageHeader
                    titulo="Mis Restaurantes"
                    subtitulo="Gestiona todos tus restaurantes desde un solo lugar"
                    icono={<FaStore className="text-2xl text-orange-600 dark:text-orange-400" />}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <Card key={i} className="overflow-hidden">
                            <CardHeader className="pb-4">
                                <div className="flex items-start space-x-4">
                                    <Skeleton className="w-15 h-15 rounded-xl" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-6 w-3/4" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[...Array(4)].map((_, j) => (
                                    <Skeleton key={j} className="h-4 w-full" />
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 flex items-center justify-center">
                <Card className="w-full max-w-md">
                    <CardContent className="pt-6">
                        <div className="text-red-600 text-lg text-center">{error}</div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const restaurantesAbiertos = restaurantes.filter(r => r.esta_abierto).length;
    const restaurantesCerrados = restaurantes.filter(r => !r.esta_abierto).length;
    const diasActivos = new Set(restaurantes.map(r => r.creado_en.split('T')[0])).size;

    const metricasRestaurantes = [
        {
            titulo: "Total Restaurantes",
            valor: restaurantes.length,
            icono: "utensils",
            color: "blue" as const
        },
        {
            titulo: "Abiertos",
            valor: restaurantesAbiertos,
            icono: "shopping-cart",
            color: "green" as const
        },
        {
            titulo: "Cerrados",
            valor: restaurantesCerrados,
            icono: "store",
            color: "red" as const
        },
        {
            titulo: "Días Activos",
            valor: diasActivos,
            icono: "chart-line",
            color: "purple" as const
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 p-6">
            {/* Header */}
            <PageHeader
                titulo="Mis Restaurantes"
                subtitulo="Gestiona todos tus restaurantes desde un solo lugar"
                icono={<FaStore className="text-2xl text-orange-600 dark:text-orange-400" />}
            />

            {/* Métricas Rápidas */}
            {restaurantes.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {metricasRestaurantes.map((metrica, index) => (
                        <MetricCard
                            key={index}
                            titulo={metrica.titulo}
                            valor={metrica.valor}
                            icono={metrica.icono}
                            color={metrica.color}
                        />
                    ))}
                </div>
            )}

            {/* Header con botón */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        Todos mis restaurantes
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {restaurantes.length} restaurantes encontrados
                    </p>
                </div>

                <Button asChild className="flex items-center gap-2">
                    <Link href="/dueno/restaurantes/nuevo">
                        <FaPlus className="text-sm" />
                        Nuevo Restaurante
                    </Link>
                </Button>
            </div>

            {/* Grid de restaurantes */}
            {restaurantes.length === 0 ? (
                <EmptyState
                    icono="🍽️"
                    titulo="No tienes restaurantes aún"
                    descripcion="Comienza creando tu primer restaurante para gestionar tu negocio"
                    accion={
                        <Button asChild className="flex items-center gap-2">
                            <Link href="/dueno/restaurantes/nuevo">
                                <FaPlus className="text-sm" />
                                Crear Mi Primer Restaurante
                            </Link>
                        </Button>
                    }
                />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {restaurantes.map((restaurante) => (
                        <Card key={restaurante.id} className="overflow-hidden hover:shadow-lg transition-all duration-200">
                            {/* Header con logo y estado */}
                            <CardHeader className="pb-4 border-b">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-4">
                                        {restaurante.logo_url ? (
                                            <Image
                                                src={restaurante.logo_url}
                                                alt={`Logo de ${restaurante.nombre}`}
                                                width={60}
                                                height={60}
                                                className="rounded-xl object-cover border"
                                                unoptimized
                                            />
                                        ) : (
                                            <div className="w-15 h-15 bg-primary/10 rounded-xl flex items-center justify-center border">
                                                <span className="text-primary text-2xl">🍽️</span>
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <CardTitle className="text-lg mb-1 line-clamp-1">
                                                {restaurante.nombre}
                                            </CardTitle>
                                            <Badge
                                                variant={restaurante.esta_abierto ? "default" : "destructive"}
                                                className={
                                                    restaurante.esta_abierto
                                                        ? "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400"
                                                        : "bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
                                                }
                                            >
                                                {restaurante.esta_abierto ? '🟢 Abierto' : '🔴 Cerrado'}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </CardHeader>

                            {/* Información del restaurante */}
                            <CardContent className="pt-6 space-y-4">
                                <div className="space-y-3 text-sm">
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <FaMapMarkerAlt className="text-muted-foreground/60" />
                                        <span className="line-clamp-2">{restaurante.direccion}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <FaPhone className="text-muted-foreground/60" />
                                        <span>{restaurante.telefono}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <FaMoneyBillWave className="text-muted-foreground/60" />
                                        <span>Envío: ${restaurante.valor_envio_base.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <FaRuler className="text-muted-foreground/60" />
                                        <span>Radio: {restaurante.radio_entrega_metros.toLocaleString()}m</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t text-xs text-muted-foreground">
                                    Creado el {new Date(restaurante.creado_en).toLocaleDateString('es-ES', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </div>
                            </CardContent>

                            {/* Botones de acción */}
                            <CardFooter className="bg-muted/50 pt-6">
                                <div className="flex gap-3 w-full">
                                    <Button asChild className="flex-1 flex items-center gap-2">
                                        <Link href={`/dueno/restaurantes/${restaurante.slug}`}>
                                            <FaEye className="text-xs" />
                                            Ver Dashboard
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => console.log('Editar:', restaurante.id)}
                                    >
                                        <FaEdit className="text-xs" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800"
                                        onClick={() => console.log('Eliminar:', restaurante.id)}
                                    >
                                        <FaTrash className="text-xs" />
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}