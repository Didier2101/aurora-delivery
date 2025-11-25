// src/components/dueno/restaurantes/RestauranteDashboardCompleto.tsx
"use client";

import { RestauranteCompleto } from "@/src/hooks/dueno/restaurantes/useRestaurantePorSlug";
import Image from "next/image";
import {
    FaUtensils,
    FaUsers,
    FaGift,
    FaClock,
    FaMapMarkerAlt,
    FaPhone,
    FaMoneyBillWave,
    FaRuler,
    FaExclamationTriangle,
    FaChartLine,
    FaDollarSign,
    FaReceipt,
    FaStar,
    FaShoppingBag,
    FaBox,
    FaTag,
    FaPercentage
} from "react-icons/fa";

// Componentes shadcn/ui
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// Componentes de gráficas
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface RestauranteDashboardCompletoProps {
    restaurante: RestauranteCompleto;
}

// Colores para gráficas
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export function RestauranteDashboardCompleto({ restaurante }: RestauranteDashboardCompletoProps) {

    // ========== DATOS REALES BASADOS EN EL SCHEMA ==========

    // 1. Datos para gráfica de categorías de productos
    const datosCategorias = restaurante.restaurante.categorias
        .filter(categoria => categoria.activa)
        .map((categoria, index) => ({
            name: categoria.nombre.length > 12 ? categoria.nombre.substring(0, 12) + '...' : categoria.nombre,
            value: restaurante.restaurante.productos.filter(p => p.categoria_id === categoria.id).length,
            color: COLORS[index % COLORS.length],
            productos: restaurante.restaurante.productos.filter(p => p.categoria_id === categoria.id)
        }))
        .filter(item => item.value > 0);

    // 2. Datos para estado de productos
    const productosActivos = restaurante.restaurante.productos.filter(p => p.activo && !p.agotado).length;
    const productosInactivos = restaurante.restaurante.productos.filter(p => !p.activo).length;
    const productosAgotados = restaurante.restaurante.productos.filter(p => p.agotado).length;

    const datosEstadoProductos = [
        { name: 'Activos', value: productosActivos, color: '#10B981' },
        { name: 'Inactivos', value: productosInactivos, color: '#EF4444' },
        { name: 'Agotados', value: productosAgotados, color: '#F59E0B' },
    ].filter(item => item.value > 0);

    // 3. Datos para personal por rol
    const personalActivo = restaurante.restaurante.personal.filter(p => p.activo);
    const datosPersonalPorRol = Object.entries(
        personalActivo.reduce((acc, empleado) => {
            acc[empleado.rol] = (acc[empleado.rol] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    ).map(([rol, count], index) => ({
        name: rol.charAt(0).toUpperCase() + rol.slice(1),
        value: count,
        color: COLORS[index % COLORS.length]
    }));

    // 4. Datos para promociones activas
    const promocionesActivas = restaurante.restaurante.promociones.filter(p => p.activa);
    const datosPromociones = promocionesActivas.map((promo, index) => ({
        name: promo.nombre.length > 10 ? promo.nombre.substring(0, 10) + '...' : promo.nombre,
        value: promo.descuento_porcentaje,
        color: COLORS[index % COLORS.length],
        promocion: promo
    }));

    // 5. Métricas rápidas con datos reales del action
    const metricasRapidas = [
        {
            icon: FaDollarSign,
            label: 'Ventas Hoy',
            value: `$${restaurante.metricas.ventasHoy.toLocaleString()}`,
            color: 'text-green-600 dark:text-green-400',
            bgColor: 'bg-green-100 dark:bg-green-900/20',
            descripcion: 'Total de ventas del día de hoy'
        },
        {
            icon: FaReceipt,
            label: 'Órdenes Hoy',
            value: restaurante.metricas.ordenesHoy.toString(),
            color: 'text-blue-600 dark:text-blue-400',
            bgColor: 'bg-blue-100 dark:bg-blue-900/20',
            descripcion: 'Órdenes recibidas hoy'
        },
        {
            icon: FaShoppingBag,
            label: 'Pendientes',
            value: restaurante.metricas.ordenesPendientes.toString(),
            color: 'text-orange-600 dark:text-orange-400',
            bgColor: 'bg-orange-100 dark:bg-orange-900/20',
            descripcion: 'Órdenes en proceso'
        },
        {
            icon: FaChartLine,
            label: 'Total Órdenes',
            value: restaurante.metricas.totalOrdenes.toLocaleString(),
            color: 'text-purple-600 dark:text-purple-400',
            bgColor: 'bg-purple-100 dark:bg-purple-900/20',
            descripcion: 'Órdenes históricas'
        },
        {
            icon: FaUtensils,
            label: 'Ticket Promedio',
            value: `$${restaurante.metricas.promedioTicket.toLocaleString()}`,
            color: 'text-indigo-600 dark:text-indigo-400',
            bgColor: 'bg-indigo-100 dark:bg-indigo-900/20',
            descripcion: 'Valor promedio por orden'
        },
        {
            icon: FaStar,
            label: 'Rating',
            value: restaurante.metricas.rating.toString(),
            color: 'text-yellow-600 dark:text-yellow-400',
            bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
            descripcion: 'Calificación del restaurante'
        }
    ];

    // 6. Estadísticas del menú
    const totalProductos = restaurante.restaurante.productos.length;
    const productosConOpciones = restaurante.restaurante.productos.filter(p => p.producto_opciones.length > 0).length;
    const productosConIngredientes = restaurante.restaurante.productos.filter(p => p.producto_ingredientes.length > 0).length;

    return (
        <TooltipProvider>
            <div className="min-h-screen bg-background p-4 lg:p-6">
                <div className="max-w-7xl mx-auto space-y-6">

                    {/* HEADER PRINCIPAL */}
                    <Card className="shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-4 flex-wrap">
                                        <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                                            {restaurante.restaurante.nombre}
                                        </h1>
                                        <Badge
                                            variant={restaurante.restaurante.esta_abierto ? "default" : "destructive"}
                                            className="text-sm"
                                        >
                                            {restaurante.restaurante.esta_abierto ? '🟢 ABIERTO' : '🔴 CERRADO'}
                                        </Badge>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-muted-foreground">
                                        <div className="space-y-2">
                                            <p className="flex items-center gap-2">
                                                <FaMapMarkerAlt className="text-muted-foreground shrink-0" />
                                                <span className="font-semibold">Dirección:</span>
                                                <span>{restaurante.restaurante.direccion}</span>
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <FaPhone className="text-muted-foreground shrink-0" />
                                                <span className="font-semibold">Teléfono:</span>
                                                <span>{restaurante.restaurante.telefono}</span>
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="flex items-center gap-2">
                                                <FaMoneyBillWave className="text-muted-foreground shrink-0" />
                                                <span className="font-semibold">Envío base:</span>
                                                <span>${restaurante.restaurante.valor_envio_base.toLocaleString()}</span>
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <FaRuler className="text-muted-foreground" />
                                                <span className="font-semibold">Radio entrega:</span>
                                                <span>{(restaurante.restaurante.radio_entrega_metros / 1000).toFixed(1)} km</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {restaurante.restaurante.logo_url && (
                                    <Image
                                        src={restaurante.restaurante.logo_url}
                                        alt={`Logo de ${restaurante.restaurante.nombre}`}
                                        width={100}
                                        height={100}
                                        className="rounded-full object-cover border-4 border-border"
                                        unoptimized
                                    />
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* MÉTRICAS RÁPIDAS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                        {metricasRapidas.map((metrica, index) => (
                            <Tooltip key={index}>
                                <TooltipTrigger asChild>
                                    <Card className="cursor-pointer transition-all hover:shadow-md">
                                        <CardContent className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`p-3 rounded-lg ${metrica.bgColor}`}>
                                                    <metrica.icon className={`text-lg ${metrica.color}`} />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-2xl font-bold text-foreground">
                                                        {metrica.value}
                                                    </p>
                                                    <p className="text-sm font-medium text-muted-foreground">
                                                        {metrica.label}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{metrica.descripcion}</p>
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>

                    {/* GRÁFICAS Y ESTADÍSTICAS */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* Gráfica de Categorías */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaTag className="text-blue-600 dark:text-blue-400 mr-2" />
                                <CardTitle className="text-lg">Productos por Categoría</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {datosCategorias.length > 0 ? (
                                    <div className="h-64">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={datosCategorias}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="name" />
                                                <YAxis />
                                                <RechartsTooltip
                                                    formatter={(value) => [`${value} productos`, 'Cantidad']}
                                                    labelFormatter={(label) => `Categoría: ${label}`}
                                                />
                                                <Bar dataKey="value" fill="#8884d8" />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <FaExclamationTriangle className="text-yellow-500 text-3xl mx-auto mb-3" />
                                        <p className="text-muted-foreground">No hay datos para mostrar</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Gráfica de Estado de Productos */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaBox className="text-green-600 dark:text-green-400 mr-2" />
                                <CardTitle className="text-lg">Estado de Productos</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {datosEstadoProductos.length > 0 ? (
                                    <div className="h-64">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={datosEstadoProductos}
                                                    cx="50%"
                                                    cy="50%"
                                                    labelLine={false}
                                                    label={({ name, value, percent }) =>
                                                        `${name}: ${value} (${((percent ?? 0) * 100).toFixed(0)}%)`
                                                    }
                                                    outerRadius={80}
                                                    fill="#8884d8"
                                                    dataKey="value"
                                                >
                                                    {datosEstadoProductos.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <RechartsTooltip formatter={(value) => [`${value} productos`, 'Cantidad']} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <FaExclamationTriangle className="text-yellow-500 text-3xl mx-auto mb-3" />
                                        <p className="text-muted-foreground">No hay productos registrados</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Personal por Rol */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaUsers className="text-purple-600 dark:text-purple-400 mr-2" />
                                <CardTitle className="text-lg">Personal por Rol</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {datosPersonalPorRol.length > 0 ? (
                                    <div className="h-64">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={datosPersonalPorRol}
                                                    cx="50%"
                                                    cy="50%"
                                                    labelLine={false}
                                                    label={({ name, value }) => `${name}: ${value}`}
                                                    outerRadius={80}
                                                    fill="#8884d8"
                                                    dataKey="value"
                                                >
                                                    {datosPersonalPorRol.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <RechartsTooltip formatter={(value) => [`${value} empleados`, 'Cantidad']} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <FaExclamationTriangle className="text-yellow-500 text-3xl mx-auto mb-3" />
                                        <p className="text-muted-foreground">No hay personal registrado</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Promociones Activas */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaPercentage className="text-orange-600 dark:text-orange-400 mr-2" />
                                <CardTitle className="text-lg">Descuentos de Promociones</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {datosPromociones.length > 0 ? (
                                    <div className="h-64">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={datosPromociones}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="name" />
                                                <YAxis />
                                                <RechartsTooltip
                                                    formatter={(value) => [`${value}%`, 'Descuento']}
                                                    labelFormatter={(label) => `Promoción: ${label}`}
                                                />
                                                <Bar dataKey="value" fill="#FF8042" />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <FaExclamationTriangle className="text-yellow-500 text-3xl mx-auto mb-3" />
                                        <p className="text-muted-foreground">No hay promociones activas</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* ESTADÍSTICAS DEL MENÚ */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                📊 Estadísticas del Menú
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalProductos}</p>
                                    <p className="text-sm text-muted-foreground">Total Productos</p>
                                </div>
                                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{productosActivos}</p>
                                    <p className="text-sm text-muted-foreground">Productos Activos</p>
                                </div>
                                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{productosConOpciones}</p>
                                    <p className="text-sm text-muted-foreground">Con Opciones</p>
                                </div>
                                <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{productosConIngredientes}</p>
                                    <p className="text-sm text-muted-foreground">Con Ingredientes</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* RESUMEN DE DATOS */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Resumen de Horarios */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaClock className="text-blue-600 dark:text-blue-400 mr-2" />
                                <CardTitle className="text-lg">Horarios Activos</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {restaurante.restaurante.horarios_restaurante
                                        .filter(h => h.activo)
                                        .map(horario => (
                                            <div key={horario.id} className="flex justify-between items-center text-sm">
                                                <span className="font-medium text-foreground">{horario.dia}</span>
                                                <Badge variant="outline" className="text-green-600 dark:text-green-400">
                                                    {horario.hora_apertura} - {horario.hora_cierre}
                                                </Badge>
                                            </div>
                                        ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Resumen de Personal */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaUsers className="text-purple-600 dark:text-purple-400 mr-2" />
                                <CardTitle className="text-lg">Personal Activo</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {personalActivo.map(empleado => (
                                        <div key={empleado.id} className="flex justify-between items-center text-sm">
                                            <span className="font-medium text-foreground">{empleado.nombre}</span>
                                            <Badge variant="secondary" className="capitalize">
                                                {empleado.rol}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Resumen de Promociones */}
                        <Card>
                            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                                <FaGift className="text-orange-600 dark:text-orange-400 mr-2" />
                                <CardTitle className="text-lg">Promociones Activas</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {promocionesActivas.map(promo => (
                                        <Tooltip key={promo.id}>
                                            <TooltipTrigger asChild>
                                                <div className="text-sm cursor-pointer">
                                                    <div className="flex justify-between items-center">
                                                        <span className="font-medium text-foreground">{promo.nombre}</span>
                                                        <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                                                            {promo.descuento_porcentaje}% OFF
                                                        </Badge>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground truncate">
                                                        {promo.descripcion || 'Sin descripción'}
                                                    </p>
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p className="max-w-xs">{promo.descripcion || 'Sin descripción'}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </TooltipProvider>
    );
}