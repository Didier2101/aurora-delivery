// src/components/personal/Equipocompleto.tsx
'use client';

import { useState } from 'react';
import { FaUsers, FaEye, FaUserShield, FaMotorcycle, FaUserTie, FaStore, FaSync, FaPlus } from "react-icons/fa";
import { ROLES } from '@/src/constants/roles';
import type { Personal } from '@/src/types/personal';
import { useObtenerPersonal } from '@/src/hooks/personal/useObtenerPersonal';
import Link from 'next/link';

// Componentes shadcn/ui
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

// Componentes personalizados
import PageHeader from "../ui/PageHeader";

interface EquipocompletoProps {
    duenoId: string;
}

const rolConfig = {
    [ROLES.ADMINISTRADOR]: {
        icon: FaUserShield,
        color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-300',
        badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
        label: 'Administrador'
    },
    [ROLES.REPARTIDOR]: {
        icon: FaMotorcycle,
        color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300',
        badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
        label: 'Repartidor'
    },
    [ROLES.MESERO]: {
        icon: FaUserTie,
        color: 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-300',
        badgeColor: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
        label: 'Mesero'
    }
};

export default function Equipocompleto({ duenoId }: EquipocompletoProps) {
    const { personal, isLoading, error, refetch } = useObtenerPersonal({ duenoId });
    const [filtroRol, setFiltroRol] = useState<string>('todos');

    const personalFiltrado = personal.filter(miembro =>
        filtroRol === 'todos' || miembro.rol === filtroRol
    );

    const estadisticas = {
        total: personal.length,
        activos: personal.filter(m => m.activo).length,
        administradores: personal.filter(m => m.rol === ROLES.ADMINISTRADOR).length,
        repartidores: personal.filter(m => m.rol === ROLES.REPARTIDOR).length,
        meseros: personal.filter(m => m.rol === ROLES.MESERO).length,
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="animate-pulse">
                        <div className="h-8 bg-muted rounded w-64 mb-6"></div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            {[...Array(4)].map((_, i) => (
                                <Card key={i}>
                                    <CardContent className="p-4">
                                        <div className="flex items-center gap-3">
                                            <Skeleton className="w-10 h-10 rounded-lg" />
                                            <div className="space-y-2">
                                                <Skeleton className="h-6 w-8" />
                                                <Skeleton className="h-4 w-12" />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <Card>
                            <CardHeader>
                                <Skeleton className="h-6 w-32" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4">
                                        <Skeleton className="w-12 h-12 rounded-full" />
                                        <div className="space-y-2 flex-1">
                                            <Skeleton className="h-4 w-32" />
                                            <Skeleton className="h-3 w-48" />
                                        </div>
                                        <Skeleton className="w-20 h-8" />
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-7xl mx-auto">
                    <Card className="border-destructive">
                        <CardContent className="p-6 text-center">
                            <h3 className="text-lg font-semibold text-destructive mb-2">
                                Error al cargar el personal
                            </h3>
                            <p className="text-muted-foreground mb-4">{error}</p>
                            <Button
                                onClick={refetch}
                                variant="destructive"
                                className="flex items-center gap-2 mx-auto"
                            >
                                <FaSync />
                                Reintentar
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header con PageHeader */}
                <PageHeader
                    titulo="Equipo Completo 👥"
                    subtitulo="Gestiona y visualiza todo tu personal"
                    icono={<FaUsers className="text-2xl text-orange-600 dark:text-orange-400" />}
                />

                {/* Métricas Principales */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                                    <FaUsers className="text-orange-600 dark:text-orange-400" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">
                                        {estadisticas.total}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Total</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                                    <FaUserShield className="text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                        {estadisticas.activos}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Activos</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                                    <FaMotorcycle className="text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                        {estadisticas.repartidores}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Repartidores</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                                    <FaUserTie className="text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                        {estadisticas.meseros}
                                    </p>
                                    <p className="text-sm text-muted-foreground">Meseros</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sección de Personal */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
                        <CardTitle className="text-xl">Mi Equipo</CardTitle>
                        <div className="flex items-center gap-4">
                            {/* Filtros */}
                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant={filtroRol === 'todos' ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setFiltroRol('todos')}
                                >
                                    Todos
                                </Button>
                                {Object.entries(rolConfig).map(([rol, config]) => (
                                    <Button
                                        key={rol}
                                        variant={filtroRol === rol ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setFiltroRol(rol)}
                                    >
                                        {config.label}
                                    </Button>
                                ))}
                            </div>

                            <Button
                                variant="outline"
                                size="icon"
                                onClick={refetch}
                            >
                                <FaSync className="text-sm" />
                            </Button>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        {personalFiltrado.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-muted-foreground text-4xl mb-2">👥</div>
                                <p className="text-muted-foreground">
                                    {filtroRol === 'todos'
                                        ? 'No tienes personal aún'
                                        : `No hay personal con el rol ${rolConfig[filtroRol as keyof typeof rolConfig]?.label || filtroRol}`
                                    }
                                </p>
                            </div>
                        ) : (
                            personalFiltrado.map((miembro: Personal) => {
                                const config = rolConfig[miembro.rol as keyof typeof rolConfig];
                                const RolIcon = config?.icon || FaUserShield;

                                return (
                                    <div
                                        key={miembro.id}
                                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                                    >
                                        <div className="flex items-center space-x-3 flex-1">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${config?.color}`}>
                                                <RolIcon className="text-lg" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <h3 className="font-semibold text-foreground truncate">
                                                        {miembro.nombre}
                                                    </h3>
                                                    <Badge variant="secondary" className={config?.badgeColor}>
                                                        <RolIcon className="w-3 h-3 mr-1" />
                                                        {config?.label}
                                                    </Badge>
                                                    <Badge variant={miembro.activo ? "default" : "destructive"}>
                                                        {miembro.activo ? 'Activo' : 'Inactivo'}
                                                    </Badge>
                                                </div>

                                                <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                                                    <div className="flex items-center gap-1">
                                                        <FaStore className="text-xs" />
                                                        <span>{miembro.restaurante?.nombre || 'Restaurante'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <span>Tel: {miembro.telefono}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Button asChild className="ml-4 whitespace-nowrap">
                                            <Link href={`/dueno/personal/${miembro.id}`}>
                                                <FaEye className="w-3 h-3 mr-2" />
                                                Ver
                                            </Link>
                                        </Button>
                                    </div>
                                );
                            })
                        )}
                    </CardContent>

                    <div className="p-6 border-t">
                        <Button asChild className="w-full" size="lg">
                            <Link href="/dueno/personal/crear">
                                <FaPlus className="w-4 h-4 mr-2" />
                                {personal.length === 0 ? 'Agregar Mi Primer Empleado' : 'Agregar Nuevo Empleado'}
                            </Link>
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}