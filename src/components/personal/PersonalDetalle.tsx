// src/components/personal/PersonalDetalle.tsx
'use client';

import Link from 'next/link';
import {
    FaArrowLeft,
    FaUserShield,
    FaMotorcycle,
    FaUserTie,
    FaStore,
    FaPhone,
    FaCalendar,
    FaMoneyBillWave,
    FaShippingFast,
    FaSync,
    FaClock,
    FaChartLine,
    FaPercentage,
    FaReceipt,
    FaUtensils,
    FaHome,
    FaTimes,
    FaSpinner,
    FaWallet,
    FaCreditCard,
    FaExchangeAlt,
    FaCrown,
    FaUser
} from 'react-icons/fa';
import { ROLES } from '@/src/constants/roles';
import { useObtenerPersonalDetalle } from '@/src/hooks/personal/useObtenerPersonalDetalle';
import type { Entrega, OrdenAceptada, Propina } from '@/src/types/personal';
import type { Rol } from '@/src/constants/roles';

// Componentes shadcn/ui
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

// Componentes personalizados
import PageHeader from "../ui/PageHeader";

interface PersonalDetalleProps {
    personalId: string;
    duenoId: string;
}

interface RolConfig {
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    badgeColor: string;
    label: string;
}

const rolConfig: Record<Rol, RolConfig> = {
    [ROLES.DUENO]: {
        icon: FaCrown,
        color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-300',
        badgeColor: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
        label: 'Dueño'
    },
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
    },
    [ROLES.CLIENTE]: {
        icon: FaUser,
        color: 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-300',
        badgeColor: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300',
        label: 'Cliente'
    }
};

interface EstadoConfig {
    label: string;
    color: string;
}

const estadoEntregaConfig: Record<string, EstadoConfig> = {
    asignada: {
        label: 'Asignada',
        color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    },
    recogida: {
        label: 'Recogida',
        color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    },
    en_camino: {
        label: 'En camino',
        color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300'
    },
    entregada: {
        label: 'Entregada',
        color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
    }
};

export default function PersonalDetalle({ personalId, duenoId }: PersonalDetalleProps) {
    const { personal, isLoading, error, refetch } = useObtenerPersonalDetalle({
        personalId,
        duenoId
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-7xl mx-auto space-y-6">
                    <Skeleton className="h-8 w-64" />
                    <Card>
                        <CardContent className="p-6">
                            <div className="animate-pulse space-y-4">
                                <div className="h-24 bg-muted rounded-lg"></div>
                                <div className="space-y-3">
                                    {[...Array(6)].map((_, i) => (
                                        <Skeleton key={i} className="h-12 rounded-lg" />
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    if (error || !personal) {
        return (
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-7xl mx-auto">
                    <Card className="border-destructive">
                        <CardContent className="p-6 text-center">
                            <h3 className="text-lg font-semibold text-destructive mb-2">
                                Error al cargar los detalles
                            </h3>
                            <p className="text-muted-foreground mb-4">{error}</p>
                            <div className="flex gap-4 justify-center">
                                <Button
                                    onClick={refetch}
                                    variant="destructive"
                                    className="flex items-center gap-2"
                                >
                                    <FaSync />
                                    Reintentar
                                </Button>
                                <Button asChild className="flex items-center gap-2">
                                    <Link href="/dueno/personal">
                                        <FaArrowLeft />
                                        Volver al equipo
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    const config = rolConfig[personal.rol];
    const RolIcon = config?.icon || FaUserShield;
    const stats = personal.estadisticas;

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header con PageHeader */}
                <PageHeader
                    titulo={personal.nombre}
                    subtitulo="Perfil completo y estadísticas de desempeño"
                    icono={<FaUserShield className="text-2xl text-orange-600 dark:text-orange-400" />}
                />

                {/* Información Principal */}
                <Card>
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Avatar y Rol */}
                            <div className="flex items-start gap-4">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${config?.color}`}>
                                    <RolIcon className="text-3xl" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-foreground">
                                        {personal.nombre}
                                    </h2>
                                    <div className="flex flex-wrap items-center gap-2 mt-2">
                                        <Badge variant="secondary" className={config?.badgeColor}>
                                            <RolIcon className="w-3 h-3 mr-1" />
                                            {config?.label}
                                        </Badge>
                                        <Badge variant={personal.activo ? "default" : "destructive"}>
                                            {personal.activo ? 'Activo' : 'Inactivo'}
                                        </Badge>
                                        {personal.esta_en_reparto && personal.rol === ROLES.REPARTIDOR && (
                                            <Badge variant="default" className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                                                <FaSpinner className="w-3 h-3 mr-1 animate-spin" />
                                                En reparto
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Información de Contacto */}
                            <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <FaPhone />
                                    <span>{personal.telefono || 'No especificado'}</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <FaStore />
                                    <span>{personal.restaurantes?.nombre}</span>
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <FaCalendar />
                                    <span>Miembro desde: {new Date(personal.creado_en).toLocaleDateString('es-ES', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Estadísticas según el Rol */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Estadísticas de Repartidor */}
                    {personal.rol === ROLES.REPARTIDOR && stats && (
                        <>
                            {/* Estadísticas de Entregas */}
                            <Card>
                                <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                    <FaShippingFast className="text-blue-600 mr-2" />
                                    <CardTitle className="text-lg">Estadísticas de Entregas</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-muted rounded-lg p-4">
                                            <p className="text-sm text-muted-foreground">Total</p>
                                            <p className="text-2xl font-bold text-foreground">{stats.entregas.total}</p>
                                        </div>
                                        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                            <p className="text-sm text-muted-foreground">Completadas</p>
                                            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.entregas.completadas}</p>
                                        </div>
                                        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                                            <p className="text-sm text-muted-foreground">En Proceso</p>
                                            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.entregas.enProceso}</p>
                                        </div>
                                        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                <FaPercentage className="text-xs" />
                                                Tasa de Éxito
                                            </p>
                                            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.entregas.tasaExito}%</p>
                                        </div>
                                    </div>
                                    {stats.entregas.tiempoPromedioMinutos > 0 && (
                                        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center gap-3">
                                            <FaClock className="text-2xl text-blue-600 dark:text-blue-400" />
                                            <div>
                                                <p className="text-sm text-muted-foreground">Tiempo promedio de entrega</p>
                                                <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                                    {stats.entregas.tiempoPromedioMinutos} minutos
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </>
                    )}

                    {/* Estadísticas de Mesero/Administrador */}
                    {(personal.rol === ROLES.MESERO || personal.rol === ROLES.ADMINISTRADOR) && stats && (
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaReceipt className="text-purple-600 mr-2" />
                                <CardTitle className="text-lg">Estadísticas de Órdenes</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-muted rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground">Total Aceptadas</p>
                                        <p className="text-2xl font-bold text-foreground">{stats.ordenes.total}</p>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                                            <FaHome className="text-xs" />
                                            Domicilio
                                        </p>
                                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.ordenes.porTipo.domicilio}</p>
                                    </div>
                                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                                            <FaUtensils className="text-xs" />
                                            Mesa
                                        </p>
                                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.ordenes.porTipo.mesa}</p>
                                    </div>
                                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                                            <FaChartLine className="text-xs" />
                                            Ticket Promedio
                                        </p>
                                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                            ${stats.ordenes.ticketPromedio.toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                {stats.ordenes.totalVentas > 0 && (
                                    <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center gap-3">
                                        <FaMoneyBillWave className="text-2xl text-green-600 dark:text-green-400" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Total en ventas procesadas</p>
                                            <p className="text-xl font-bold text-green-600 dark:text-green-400">
                                                ${stats.ordenes.totalVentas.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    )}

                    {/* Estadísticas de Propinas */}
                    {stats && stats.propinas.cantidad > 0 && (
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaMoneyBillWave className="text-yellow-600 mr-2" />
                                <CardTitle className="text-lg">Propinas Recibidas</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 col-span-2">
                                        <p className="text-sm text-muted-foreground">Total Acumulado</p>
                                        <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                                            ${stats.propinas.total.toLocaleString()}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {stats.propinas.cantidad} propinas • Promedio: ${stats.propinas.promedio.toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-foreground">Por método de pago:</p>
                                    {stats.propinas.porTipo.efectivo > 0 && (
                                        <div className="flex items-center justify-between p-2 bg-muted rounded">
                                            <span className="text-sm text-muted-foreground flex items-center gap-2">
                                                <FaWallet />
                                                Efectivo
                                            </span>
                                            <span className="font-semibold text-foreground">
                                                ${stats.propinas.porTipo.efectivo.toLocaleString()}
                                            </span>
                                        </div>
                                    )}
                                    {stats.propinas.porTipo.tarjeta > 0 && (
                                        <div className="flex items-center justify-between p-2 bg-muted rounded">
                                            <span className="text-sm text-muted-foreground flex items-center gap-2">
                                                <FaCreditCard />
                                                Tarjeta
                                            </span>
                                            <span className="font-semibold text-foreground">
                                                ${stats.propinas.porTipo.tarjeta.toLocaleString()}
                                            </span>
                                        </div>
                                    )}
                                    {stats.propinas.porTipo.transferencia > 0 && (
                                        <div className="flex items-center justify-between p-2 bg-muted rounded">
                                            <span className="text-sm text-muted-foreground flex items-center gap-2">
                                                <FaExchangeAlt />
                                                Transferencia
                                            </span>
                                            <span className="font-semibold text-foreground">
                                                ${stats.propinas.porTipo.transferencia.toLocaleString()}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Actividad Reciente */}
                <Card>
                    <CardHeader>
                        <CardTitle>Actividad Reciente</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* Últimas Entregas (Repartidores) */}
                        {personal.rol === ROLES.REPARTIDOR && personal.entregas && personal.entregas.length > 0 && (
                            <div>
                                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                                    <FaShippingFast className="text-blue-600" />
                                    Últimas Entregas
                                </h4>
                                <div className="space-y-3">
                                    {personal.entregas.slice(0, 10).map((entrega: Entrega) => {
                                        const estadoConfig = estadoEntregaConfig[entrega.estado];
                                        return (
                                            <div key={entrega.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <p className="font-medium text-foreground">
                                                            {entrega.ordenes?.nombre_cliente || 'Sin nombre'}
                                                        </p>
                                                        <Badge variant="secondary" className={estadoConfig?.color}>
                                                            {estadoConfig?.label || entrega.estado}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {entrega.ordenes?.direccion_entrega || 'Sin dirección'}
                                                    </p>
                                                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                                                        <span>#{entrega.orden_id.slice(0, 8)}</span>
                                                        <span>${entrega.ordenes?.total.toLocaleString() || 0}</span>
                                                        <span>{new Date(entrega.asignada_en).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Últimas Órdenes Aceptadas (Meseros/Admins) */}
                        {(personal.rol === ROLES.MESERO || personal.rol === ROLES.ADMINISTRADOR) &&
                            personal.ordenes_aceptadas && personal.ordenes_aceptadas.length > 0 && (
                                <div>
                                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                                        <FaReceipt className="text-purple-600" />
                                        Últimas Órdenes Aceptadas
                                    </h4>
                                    <div className="space-y-3">
                                        {personal.ordenes_aceptadas.slice(0, 10).map((orden: OrdenAceptada) => (
                                            <div key={orden.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <p className="font-medium text-foreground">
                                                            {orden.nombre_cliente}
                                                        </p>
                                                        <Badge variant={orden.tipo === 'domicilio' ? "default" : "secondary"}>
                                                            {orden.tipo}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                        <span>#{orden.id.slice(0, 8)}</span>
                                                        <span className="font-semibold text-foreground">${orden.total.toLocaleString()}</span>
                                                        <span>{new Date(orden.creada_en).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        {/* Últimas Propinas */}
                        {personal.propinas && personal.propinas.length > 0 && (
                            <div>
                                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                                    <FaMoneyBillWave className="text-yellow-600" />
                                    Últimas Propinas Recibidas
                                </h4>
                                <div className="space-y-3">
                                    {personal.propinas.slice(0, 8).map((propina: Propina) => (
                                        <div key={propina.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                                            <div>
                                                <p className="font-medium text-foreground">
                                                    ${propina.monto.toLocaleString()}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {propina.ordenes?.nombre_cliente || 'Sin cliente'} • {propina.tipo}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {propina.metodo} • {new Date(propina.creada_en).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sin actividad */}
                        {(!personal.entregas || personal.entregas.length === 0) &&
                            (!personal.ordenes_aceptadas || personal.ordenes_aceptadas.length === 0) &&
                            (!personal.propinas || personal.propinas.length === 0) && (
                                <div className="text-center py-12 text-muted-foreground">
                                    <FaTimes className="text-4xl mx-auto mb-3 opacity-50" />
                                    <p>No hay actividad reciente para mostrar</p>
                                </div>
                            )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}