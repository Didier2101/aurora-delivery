"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    FaStore,
    FaUtensils,
    FaShoppingBag,
    FaUsers,
    FaMotorcycle,
    FaChartBar,
    FaCog,
    FaChevronDown,
    FaChevronRight,
    FaHome,
    FaMoneyBillWave,
    FaTags,
} from "react-icons/fa";
import PanelNoDisponible from "../ui/PanelNoDisponible";

export default function OwnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'restaurantes']);
    const pathname = usePathname();

    const toggleSection = (section: string) => {
        setExpandedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const isActive = (path: string) => pathname === path;

    const navigationItems = [
        {
            id: "dashboard",
            name: "Dashboard Principal",
            icon: FaHome,
            href: "/dueno",
            description: "Vista general del negocio"
        },
        {
            id: "restaurantes",
            name: "Gestión de Restaurantes",
            icon: FaStore,
            children: [
                {
                    name: "Mis Restaurantes",
                    href: "/dueno/restaurantes",
                    description: "Lista completa de restaurantes"
                },
                {
                    name: "Crear Restaurante",
                    href: "/dueno/restaurantes/nuevo",
                    description: "Agregar nuevo restaurante"
                },
                {
                    name: "Configuración General",
                    href: "/dueno/restaurantes/configuracion",
                    description: "Ajustes globales"
                },
                {
                    name: "Horarios de Atención",
                    href: "/dueno/restaurantes/horarios",
                    description: "Gestionar horarios"
                }
            ]
        },
        {
            id: "menu",
            name: "Gestión del Menú",
            icon: FaUtensils,
            children: [
                {
                    name: "Categorías",
                    href: "/dueno/menu/categorias",
                    description: "Organizar categorías"
                },
                {
                    name: "Todos los Productos",
                    href: "/dueno/menu/productos",
                    description: "Inventario completo"
                },
                {
                    name: "Crear Producto",
                    href: "/dueno/menu/productos/crear",
                    description: "Agregar nuevo producto"
                },
                {
                    name: "Ingredientes y Alérgenos",
                    href: "/dueno/menu/ingredientes",
                    description: "Gestionar ingredientes"
                },
                {
                    name: "Opciones y Personalización",
                    href: "/dueno/menu/opciones",
                    description: "Grupos de opciones"
                }
            ]
        },
        {
            id: "ordenes",
            name: "Órdenes y Pedidos",
            icon: FaShoppingBag,
            children: [
                {
                    name: "Todas las Órdenes",
                    href: "/dueno/ordenes",
                    description: "Historial completo"
                },
                {
                    name: "Órdenes Activas",
                    href: "/dueno/ordenes/activas",
                    description: "Pedidos en proceso"
                },
                {
                    name: "Seguimiento en Tiempo Real",
                    href: "/dueno/ordenes/seguimiento",
                    description: "Monitoreo de pedidos"
                },
                {
                    name: "Tiempos de Entrega",
                    href: "/dueno/ordenes/tiempos",
                    description: "Métricas de tiempo"
                }
            ]
        },
        {
            id: "pagos",
            name: "Pagos y Finanzas",
            icon: FaMoneyBillWave,
            children: [
                {
                    name: "Transacciones",
                    href: "/dueno/pagos",
                    description: "Todos los pagos"
                },
                {
                    name: "Reportes Financieros",
                    href: "/dueno/pagos/reportes",
                    description: "Análisis financiero"
                },
                {
                    name: "Gestión de Propinas",
                    href: "/dueno/pagos/propinas",
                    description: "Distribución de propinas"
                }
            ]
        },
        {
            id: "personal",
            name: "Gestión de Personal",
            icon: FaUsers,
            children: [
                {
                    name: "Equipo Completo",
                    href: "/dueno/personal",
                    description: "Todo el personal"
                },
                {
                    name: "Repartidores",
                    href: "/dueno/personal/repartidores",
                    description: "Gestión de delivery"
                },
                {
                    name: "Agregar Miembro",
                    href: "/dueno/personal/crear",
                    description: "Nuevo empleado"
                },

            ]
        },
        {
            id: "entregas",
            name: "Logística de Entregas",
            icon: FaMotorcycle,
            children: [
                {
                    name: "Entregas en Curso",
                    href: "/dueno/entregas",
                    description: "Delivery activos"
                },
                {
                    name: "Historial de Entregas",
                    href: "/dueno/entregas/historial",
                    description: "Todas las entregas"
                },
                {
                    name: "Asignación de Repartidores",
                    href: "/dueno/entregas/asignaciones",
                    description: "Distribuir pedidos"
                }
            ]
        },
        {
            id: "promociones",
            name: "Marketing y Promociones",
            icon: FaTags,
            children: [
                {
                    name: "Todas las Promociones",
                    href: "/dueno/promociones",
                    description: "Campañas activas"
                },
                {
                    name: "Crear Promoción",
                    href: "/dueno/promociones/crear",
                    description: "Nueva campaña"
                },
                {
                    name: "Cupones y Descuentos",
                    href: "/dueno/promociones/cupones",
                    description: "Gestión de cupones"
                }
            ]
        },
        {
            id: "analiticas",
            name: "Reportes y Analytics",
            icon: FaChartBar,
            href: "/dueno/analiticas",
            description: "Métricas y estadísticas"
        },
        {
            id: "configuracion",
            name: "Configuración del Sistema",
            icon: FaCog,
            href: "/dueno/configuracion",
            description: "Ajustes avanzados"
        }
    ];

    return (
        <>

            <PanelNoDisponible />
            {/* Layout para desktop */}
            <div className="hidden lg:flex h-screen bg-background text-foreground">
                {/* Sidebar */}
                <aside className="flex flex-col w-80 bg-white shadow-md border-r border-gray-100 dark:bg-zinc-900 dark:border-zinc-800">
                    {/* Header del Sidebar */}
                    <div className="p-6 border-b border-gray-100 dark:border-zinc-800">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
                                <FaStore className="text-white text-xl" />
                            </div>
                            <div>
                                <h1 className="text-xl font-extrabold text-foreground">Aurora Delivery</h1>
                                <p className="text-sm text-gray-600 dark:text-zinc-400">Panel del Dueño</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto py-4">
                        <div className="space-y-1 px-4">
                            {navigationItems.map((item) => (
                                <div key={item.id}>
                                    {item.href ? (
                                        <Link
                                            href={item.href}
                                            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${isActive(item.href)
                                                ? 'bg-primary/10 text-primary border-r-2 border-primary'
                                                : 'text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800'
                                                }`}
                                        >
                                            <item.icon
                                                className={`text-lg ${isActive(item.href)
                                                    ? 'text-primary'
                                                    : 'text-gray-400 dark:text-zinc-500'
                                                    }`}
                                            />
                                            <div className="flex-1 min-w-0">
                                                <span className="font-semibold block text-foreground">{item.name}</span>
                                                <span className="text-xs text-gray-500 dark:text-zinc-500 block mt-1">
                                                    {item.description}
                                                </span>
                                            </div>
                                        </Link>
                                    ) : (
                                        <div>
                                            <button
                                                onClick={() => toggleSection(item.id)}
                                                className={`flex items-center justify-between w-full p-3 rounded-xl transition-all duration-200 group ${expandedSections.includes(item.id)
                                                    ? 'bg-primary/10 text-primary'
                                                    : 'text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                                    <item.icon
                                                        className={`text-lg ${expandedSections.includes(item.id)
                                                            ? 'text-primary'
                                                            : 'text-gray-400 dark:text-zinc-500'
                                                            }`}
                                                    />
                                                    <div className="text-left flex-1 min-w-0">
                                                        <span className="font-semibold block text-foreground">{item.name}</span>
                                                        <span className="text-xs text-gray-500 dark:text-zinc-500 block mt-1">
                                                            {item.children?.length} secciones
                                                        </span>
                                                    </div>
                                                </div>
                                                {expandedSections.includes(item.id) ? (
                                                    <FaChevronDown className="text-sm text-gray-400 dark:text-zinc-500" />
                                                ) : (
                                                    <FaChevronRight className="text-sm text-gray-400 dark:text-zinc-500" />
                                                )}
                                            </button>

                                            {expandedSections.includes(item.id) && item.children && (
                                                <div className="ml-4 mt-1 space-y-1 border-l-2 border-gray-200 dark:border-zinc-700 pl-4">
                                                    {item.children.map((child, index) => (
                                                        <Link
                                                            key={index}
                                                            href={child.href}
                                                            className={`block p-3 rounded-lg transition-all duration-200 group ${isActive(child.href)
                                                                ? 'bg-primary/20 text-primary'
                                                                : 'text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800'
                                                                }`}
                                                        >
                                                            <div className="font-semibold text-sm text-foreground">{child.name}</div>
                                                            <div className="text-xs text-gray-500 dark:text-zinc-500 mt-1">
                                                                {child.description}
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </nav>

                    {/* Footer del Sidebar */}
                    <div className="p-4 border-t border-gray-100 dark:border-zinc-800">
                        <div className="text-center text-sm text-gray-600 dark:text-zinc-400">
                            <p>© 2024 Aurora Delivery</p>
                            <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1">v2.1.0</p>
                        </div>
                    </div>
                </aside>

                <main className="flex-1 overflow-auto pb-4">
                    {children}
                </main>
            </div>
        </>
    );
}