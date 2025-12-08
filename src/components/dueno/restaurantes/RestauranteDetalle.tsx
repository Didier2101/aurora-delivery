// src/components/dueno/restaurantes/RestauranteDetalle.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    FaStore,
    FaMapMarkerAlt,
    FaPhone,
    FaClock,
    FaUsers,
    FaShoppingCart,
    FaChartLine,
    FaUtensils,
    FaCog,
    FaSync,
    FaEdit,
    FaDoorOpen,
    FaDoorClosed,
    FaMoneyBillWave,
    FaShippingFast,
    FaUserFriends,
    FaChartBar,
    FaReceipt,
    FaUserPlus,
    FaTags,
    FaBoxOpen,
    FaMotorcycle,
    FaClipboardList,
    FaCubes,
    FaIdCard,
    FaCalendarAlt,
    FaBell,
    FaFileInvoiceDollar,
    FaEye,
    FaPlus
} from 'react-icons/fa';
import { Header } from '@/src/components/layout/Header';
import { useRestaurantePorSlug } from '@/src/hooks/dueno/restaurantes/useRestaurantePorSlug';
import { LoadingOverlay } from '../../ui/LoadingOverlay';

interface RestauranteDetalleProps {
    slug: string;
}

export default function RestauranteDetalle({ slug }: RestauranteDetalleProps) {
    const { restaurante, loading, error, refetch } = useRestaurantePorSlug(slug);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await refetch();
        setIsRefreshing(false);
    };

    // Formatear número de teléfono
    const formatTelefono = (telefono: string | null) => {
        if (!telefono) return 'No registrado';
        // Formato básico para teléfono colombiano
        return telefono.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    };

    // Formatear moneda
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    // Calcular total de personal
    const totalPersonal = restaurante?.estadisticas?.roles_personal
        ? Object.values(restaurante.estadisticas.roles_personal).reduce((a, b) => a + b, 0)
        : 0;

    return (
        <>
            {/* Loading Overlay - Se muestra durante carga inicial */}
            <LoadingOverlay
                isLoading={loading && !restaurante}
                message="Cargando información del restaurante..."
            />

            {/* Loading Overlay para refresh */}
            <LoadingOverlay
                isLoading={isRefreshing}
                message="Actualizando datos..."
            />
            <div className="min-h-screen bg-gray-50">


                <Header
                    icon={<FaStore className="text-white text-lg" />}
                    title={restaurante?.nombre || "Cargando..."}
                    subtitle={restaurante ? `Dashboard - ${restaurante.direccion}` : "Cargando información..."}
                    onBack={() => window.history.back()}
                />

                {/* Contenido Principal */}
                <div className="px-6 py-8">
                    {/* Botones de acción */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleRefresh}
                                disabled={loading || isRefreshing}
                                className="inline-flex items-center px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                            >
                                {isRefreshing ? (
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500 mr-2"></div>
                                ) : (
                                    <FaSync className="w-4 h-4 mr-2" />
                                )}
                                Actualizar
                            </button>

                            <div className={`px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 ${restaurante?.esta_abierto
                                ? 'bg-green-100 text-green-800 border border-green-200'
                                : 'bg-red-100 text-red-800 border border-red-200'
                                }`}>
                                {restaurante?.esta_abierto ? (
                                    <>
                                        <FaDoorOpen className="w-3 h-3" />
                                        Abierto
                                    </>
                                ) : (
                                    <>
                                        <FaDoorClosed className="w-3 h-3" />
                                        Cerrado
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <Link
                                href={`/dueno/restaurantes/${slug}/reportes`}
                                className="inline-flex items-center px-4 py-2.5 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg transition-colors shadow-sm"
                            >
                                <FaChartBar className="w-4 h-4 mr-2" />
                                Reportes
                            </Link>
                            <Link
                                href={`/dueno/restaurantes/${slug}/configuracion`}
                                className="inline-flex items-center px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <FaCog className="w-4 h-4 mr-2" />
                                Configuración
                            </Link>
                        </div>
                    </div>

                    {/* Estado de carga */}
                    {loading && !isRefreshing && (
                        <div className="flex flex-col items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"></div>
                            <p className="text-gray-600">Cargando información del restaurante...</p>
                        </div>
                    )}

                    {/* Error */}
                    {error && !loading && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
                            <div className="flex items-start">
                                <FaUsers className="w-5 h-5 text-red-500 mt-0.5 mr-3 shrink-0" />
                                <div>
                                    <h3 className="text-red-800 font-medium">Error al cargar el restaurante</h3>
                                    <p className="text-red-600 text-sm mt-1">{error}</p>
                                    <div className="flex gap-3 mt-4">
                                        <button
                                            onClick={handleRefresh}
                                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                                        >
                                            Intentar nuevamente
                                        </button>
                                        <Link
                                            href="/dueno/restaurantes"
                                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                                        >
                                            Volver a restaurantes
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Información del restaurante */}
                    {restaurante && !loading && (
                        <div className="space-y-6">
                            {/* Header con estadísticas principales */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                <div className="flex flex-col lg:flex-row gap-6">
                                    {/* Logo e información principal */}
                                    <div className="lg:w-1/3">
                                        <div className="flex flex-col items-center lg:items-start">
                                            <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-gray-200 mb-4">
                                                {restaurante.logo_url ? (
                                                    <Image
                                                        src={restaurante.logo_url}
                                                        alt={restaurante.nombre}
                                                        width={128}
                                                        height={128}
                                                        className="w-full h-full object-cover"
                                                        unoptimized={true}
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-orange-100 flex items-center justify-center">
                                                        <FaStore className="w-12 h-12 text-orange-400" />
                                                    </div>
                                                )}
                                            </div>

                                            <h2 className="text-xl font-bold text-gray-900 text-center lg:text-left">
                                                {restaurante.nombre}
                                            </h2>

                                            <div className="flex items-center gap-2 mt-2 text-gray-600">
                                                <FaMapMarkerAlt className="w-4 h-4" />
                                                <span className="text-sm">{restaurante.direccion}</span>
                                            </div>

                                            <div className="flex items-center gap-2 mt-1 text-gray-600">
                                                <FaPhone className="w-4 h-4" />
                                                <span className="text-sm">{formatTelefono(restaurante.telefono)}</span>
                                            </div>

                                            <div className="mt-4">
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/editar`}
                                                    className="inline-flex items-center px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium"
                                                >
                                                    <FaEdit className="w-4 h-4 mr-2" />
                                                    Editar Información
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Estadísticas principales */}
                                    <div className="lg:w-2/3">
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-orange-700">Ventas Totales</span>
                                                    <FaMoneyBillWave className="w-4 h-4 text-orange-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-orange-600">
                                                    {formatCurrency(restaurante.estadisticas?.ventas_totales || 0)}
                                                </p>
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/reportes/ventas`}
                                                    className="text-xs text-orange-600 hover:text-orange-700 mt-2 block"
                                                >
                                                    Ver reporte detallado →
                                                </Link>
                                            </div>

                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-blue-700">Órdenes Totales</span>
                                                    <FaShoppingCart className="w-4 h-4 text-blue-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-blue-600">
                                                    {restaurante.estadisticas?.total_ordenes || '0'}
                                                </p>
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/ordenes`}
                                                    className="text-xs text-blue-600 hover:text-blue-700 mt-2 block"
                                                >
                                                    Ver todas las órdenes →
                                                </Link>
                                            </div>

                                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-green-700">Ticket Promedio</span>
                                                    <FaChartLine className="w-4 h-4 text-green-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-green-600">
                                                    {formatCurrency(restaurante.estadisticas?.promedio_ticket || 0)}
                                                </p>
                                            </div>

                                            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-purple-700">Órdenes Hoy</span>
                                                    <FaClock className="w-4 h-4 text-purple-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-purple-600">
                                                    {restaurante.estadisticas?.ordenes_hoy || '0'}
                                                </p>
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/ordenes?hoy=true`}
                                                    className="text-xs text-purple-600 hover:text-purple-700 mt-2 block"
                                                >
                                                    Ver órdenes de hoy →
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Segunda fila de estadísticas */}
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-red-700">Pendientes</span>
                                                    <FaClipboardList className="w-4 h-4 text-red-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-red-600">
                                                    {restaurante.estadisticas?.ordenes_pendientes || '0'}
                                                </p>
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/ordenes?estado=pendiente`}
                                                    className="text-xs text-red-600 hover:text-red-700 mt-2 block"
                                                >
                                                    Ver pendientes →
                                                </Link>
                                            </div>

                                            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-indigo-700">Ventas Hoy</span>
                                                    <FaFileInvoiceDollar className="w-4 h-4 text-indigo-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-indigo-600">
                                                    {formatCurrency(restaurante.estadisticas?.ventas_hoy || 0)}
                                                </p>
                                            </div>

                                            <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-pink-700">Total Personal</span>
                                                    <FaUserFriends className="w-4 h-4 text-pink-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-pink-600">
                                                    {totalPersonal}
                                                </p>
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/personal`}
                                                    className="text-xs text-pink-600 hover:text-pink-700 mt-2 block"
                                                >
                                                    Gestionar personal →
                                                </Link>
                                            </div>

                                            <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-cyan-700">Categorías</span>
                                                    <FaBoxOpen className="w-4 h-4 text-cyan-500" />
                                                </div>
                                                <p className="text-2xl font-bold text-cyan-600">
                                                    {restaurante.categorias?.length || '0'}
                                                </p>
                                                <Link
                                                    href={`/dueno/restaurantes/${slug}/menu/categorias`}
                                                    className="text-xs text-cyan-600 hover:text-cyan-700 mt-2 block"
                                                >
                                                    Ver categorías →
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Grid de módulos principales */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Módulo de Órdenes */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                            <FaShoppingCart className="text-orange-500" />
                                            Gestión de Órdenes
                                        </h3>
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/ordenes`}
                                            className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                                        >
                                            Ver todo →
                                        </Link>
                                    </div>
                                    <div className="space-y-3">
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/ordenes/nueva`}
                                            className="block p-3 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                                                        <FaPlus className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-orange-700">Nueva Orden</span>
                                                </div>
                                                <FaShoppingCart className="w-4 h-4 text-orange-400 group-hover:text-orange-500" />
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/ordenes?estado=pendiente`}
                                            className="block p-3 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                                                        <FaClipboardList className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-yellow-700">Órdenes Pendientes</span>
                                                </div>
                                                <span className="text-sm font-bold text-yellow-600">
                                                    {restaurante.estadisticas?.ordenes_pendientes || 0}
                                                </span>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/ordenes?tipo=domicilio`}
                                            className="block p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                                                        <FaMotorcycle className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-blue-700">Delivery</span>
                                                </div>
                                                <FaMotorcycle className="w-4 h-4 text-blue-400 group-hover:text-blue-500" />
                                            </div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Módulo de Menú */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                            <FaUtensils className="text-green-500" />
                                            Gestión del Menú
                                        </h3>
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/menu`}
                                            className="text-sm text-green-500 hover:text-green-600 font-medium"
                                        >
                                            Ver todo →
                                        </Link>
                                    </div>
                                    <div className="space-y-3">
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/menu/nuevo`}
                                            className="block p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                                        <FaPlus className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-green-700">Nuevo Producto</span>
                                                </div>
                                                <FaUtensils className="w-4 h-4 text-green-400 group-hover:text-green-500" />
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/menu/categorias`}
                                            className="block p-3 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                                                        <FaBoxOpen className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-teal-700">Categorías</span>
                                                </div>
                                                <span className="text-sm font-bold text-teal-600">
                                                    {restaurante.categorias?.length || 0}
                                                </span>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/menu/ingredientes`}
                                            className="block p-3 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                                                        <FaCubes className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-emerald-700">Ingredientes</span>
                                                </div>
                                                <FaCubes className="w-4 h-4 text-emerald-400 group-hover:text-emerald-500" />
                                            </div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Módulo de Personal */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                            <FaUserFriends className="text-purple-500" />
                                            Gestión de Personal
                                        </h3>
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/personal`}
                                            className="text-sm text-purple-500 hover:text-purple-600 font-medium"
                                        >
                                            Ver todo →
                                        </Link>
                                    </div>
                                    <div className="space-y-3">
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/personal/nuevo`}
                                            className="block p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                                                        <FaUserPlus className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-purple-700">Agregar Personal</span>
                                                </div>
                                                <FaUserPlus className="w-4 h-4 text-purple-400 group-hover:text-purple-500" />
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/personal?rol=mesero`}
                                            className="block p-3 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                                                        <FaIdCard className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-pink-700">Meseros</span>
                                                </div>
                                                <span className="text-sm font-bold text-pink-600">
                                                    {restaurante.estadisticas?.roles_personal?.mesero || 0}
                                                </span>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/personal?rol=repartidor`}
                                            className="block p-3 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors group"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                                                        <FaMotorcycle className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-indigo-700">Repartidores</span>
                                                </div>
                                                <span className="text-sm font-bold text-indigo-600">
                                                    {restaurante.estadisticas?.roles_personal?.repartidor || 0}
                                                </span>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Reportes y Configuración */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Reportes y Análisis */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                            <FaChartBar className="text-blue-500" />
                                            Reportes y Análisis
                                        </h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/reportes/ventas`}
                                            className="block p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaMoneyBillWave className="w-8 h-8 text-blue-500 mb-2" />
                                                <span className="font-medium text-blue-700">Reporte de Ventas</span>
                                                <p className="text-xs text-blue-600 mt-1">Análisis detallado de ingresos</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/reportes/ordenes`}
                                            className="block p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaReceipt className="w-8 h-8 text-green-500 mb-2" />
                                                <span className="font-medium text-green-700">Reporte de Órdenes</span>
                                                <p className="text-xs text-green-600 mt-1">Estadísticas por tipo y estado</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/reportes/productos`}
                                            className="block p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaUtensils className="w-8 h-8 text-orange-500 mb-2" />
                                                <span className="font-medium text-orange-700">Productos Más Vendidos</span>
                                                <p className="text-xs text-orange-600 mt-1">Análisis de popularidad</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/reportes/clientes`}
                                            className="block p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaUserFriends className="w-8 h-8 text-purple-500 mb-2" />
                                                <span className="font-medium text-purple-700">Clientes Frecuentes</span>
                                                <p className="text-xs text-purple-600 mt-1">Segmentación y fidelización</p>
                                            </div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Configuración y Más */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                            <FaCog className="text-gray-500" />
                                            Configuración y Más
                                        </h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/configuracion/horarios`}
                                            className="block p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaCalendarAlt className="w-8 h-8 text-gray-500 mb-2" />
                                                <span className="font-medium text-gray-700">Horarios</span>
                                                <p className="text-xs text-gray-600 mt-1">Configurar días y horas</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/configuracion/delivery`}
                                            className="block p-4 bg-cyan-50 border border-cyan-200 rounded-lg hover:bg-cyan-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaShippingFast className="w-8 h-8 text-cyan-500 mb-2" />
                                                <span className="font-medium text-cyan-700">Delivery</span>
                                                <p className="text-xs text-cyan-600 mt-1">Zonas y tarifas</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/promociones`}
                                            className="block p-4 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaTags className="w-8 h-8 text-yellow-500 mb-2" />
                                                <span className="font-medium text-yellow-700">Promociones</span>
                                                <p className="text-xs text-yellow-600 mt-1">Descuentos y ofertas</p>
                                            </div>
                                        </Link>

                                        <Link
                                            href={`/dueno/restaurantes/${slug}/notificaciones`}
                                            className="block p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors group"
                                        >
                                            <div className="flex flex-col items-center text-center">
                                                <FaBell className="w-8 h-8 text-red-500 mb-2" />
                                                <span className="font-medium text-red-700">Notificaciones</span>
                                                <p className="text-xs text-red-600 mt-1">Alertas y recordatorios</p>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Órdenes Recientes */}
                            {restaurante.estadisticas?.ordenes_recientes && restaurante.estadisticas.ordenes_recientes.length > 0 && (
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                                            <FaClock className="text-blue-500" />
                                            Órdenes Recientes
                                        </h3>
                                        <Link
                                            href={`/dueno/restaurantes/${slug}/ordenes`}
                                            className="text-sm text-blue-500 hover:text-blue-600 font-medium"
                                        >
                                            Ver todas →
                                        </Link>
                                    </div>
                                    <div className="space-y-2">
                                        {restaurante.estadisticas.ordenes_recientes.map((orden) => (
                                            <div
                                                key={orden.id}
                                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                                            >
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium text-gray-900">{orden.cliente_nombre}</span>
                                                        <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${orden.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                                                            orden.estado === 'aceptada' ? 'bg-blue-100 text-blue-800' :
                                                                orden.estado === 'preparando' ? 'bg-orange-100 text-orange-800' :
                                                                    orden.estado === 'en_camino' ? 'bg-purple-100 text-purple-800' :
                                                                        'bg-green-100 text-green-800'
                                                            }`}>
                                                            {orden.estado}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-3 mt-1">
                                                        <span className="text-xs text-gray-500">
                                                            {new Date(orden.creada_en).toLocaleTimeString('es-CO', {
                                                                hour: '2-digit',
                                                                minute: '2-digit'
                                                            })}
                                                        </span>
                                                        <span className="text-xs text-gray-500 capitalize">{orden.tipo}</span>
                                                        <span className="text-xs text-gray-500">{orden.productos_count} productos</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold text-gray-900">
                                                        {formatCurrency(orden.total)}
                                                    </span>
                                                    <Link
                                                        href={`/dueno/restaurantes/${slug}/ordenes/${orden.id}`}
                                                        className="text-blue-500 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <FaEye className="w-4 h-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>

    );
}