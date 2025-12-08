// config/navigation.ts
import {
    FaStore,
    FaUtensils,
    FaShoppingBag,
    FaUsers,
    FaCog,
    FaHome,
    FaMoneyBillWave,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import { Rol } from "../constants/roles";

export interface NavigationChild {
    name: string;
    href: string;
    description: string;
}

export interface NavigationItem {
    id: string;
    name: string;
    icon: IconType;
    href?: string;
    description: string;
    children?: NavigationChild[];
}

// ============================================
// NAVEGACIÓN DEL DUEÑO
// ============================================
export const ownerNavigation: NavigationItem[] = [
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
                description: "Lista completa"
            },
            {
                name: "Crear Restaurante",
                href: "/dueno/restaurantes/nuevo",
                description: "Agregar nuevo"
            }
        ],
        description: "Administrar restaurantes"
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
                name: "Agregar Miembro",
                href: "/dueno/personal/crear",
                description: "Nuevo empleado"
            },

        ],
        description: "Administrar equipo"
    },



];

// ============================================
// NAVEGACIÓN DEL ADMINISTRADOR (Ejemplo)
// ============================================
export const adminNavigation: NavigationItem[] = [
    {
        id: "dashboard",
        name: "Dashboard",
        icon: FaHome,
        href: "/admin",
        description: "Vista general"
    },
    {
        id: "ordenes",
        name: "Órdenes",
        icon: FaShoppingBag,
        href: "/admin/ordenes",
        description: "Gestión de pedidos"
    },
    {
        id: "menu",
        name: "Menú",
        icon: FaUtensils,
        href: "/admin/menu",
        description: "Gestión del menú"
    },
    {
        id: "personal",
        name: "Personal",
        icon: FaUsers,
        href: "/admin/personal",
        description: "Gestión de equipo"
    },
    {
        id: "configuracion",
        name: "Configuración",
        icon: FaCog,
        href: "/admin/configuracion",
        description: "Ajustes"
    }
];

// ============================================
// NAVEGACIÓN DEL CAJERO (Ejemplo)
// ============================================
export const cajeroNavigation: NavigationItem[] = [
    {
        id: "dashboard",
        name: "Dashboard",
        icon: FaHome,
        href: "/cajero",
        description: "Vista general"
    },
    {
        id: "ordenes",
        name: "Órdenes",
        icon: FaShoppingBag,
        href: "/cajero/ordenes",
        description: "Procesar pedidos"
    },
    {
        id: "pagos",
        name: "Pagos",
        icon: FaMoneyBillWave,
        href: "/cajero/pagos",
        description: "Gestión de pagos"
    }
];

// ============================================
// HELPER: Obtener navegación por rol
// ============================================

export function getNavigationByRole(role: Rol): NavigationItem[] {
    const navigationMap: Record<Rol, NavigationItem[]> = {
        dueno: ownerNavigation,
        administrador: adminNavigation,
        cajero: cajeroNavigation,
        mesero: [], // TODO: Implementar
        cocinero: [], // TODO: Implementar
        repartidor: [], // TODO: Implementar
        cliente: [], // TODO: Implementar
    };

    return navigationMap[role] || [];
}