// src/components/dashboard/AccionesRapidasSection.tsx
import Link from 'next/link';
import { FaPlus, FaUtensils, FaUsers, FaChartLine } from "react-icons/fa";

export default function AccionesRapidasSection() {
    const acciones = [
        {
            href: "/dueno/restaurantes/nuevo",
            icon: FaPlus,
            titulo: "Nuevo Restaurante",
            color: "blue"
        },
        {
            href: "/dueno/productos",
            icon: FaUtensils,
            titulo: "Gestionar Productos",
            color: "green"
        },
        {
            href: "/dueno/personal",
            icon: FaUsers,
            titulo: "Personal",
            color: "purple"
        },
        {
            href: "/dueno/reportes",
            icon: FaChartLine,
            titulo: "Reportes",
            color: "orange"
        }
    ];

    const colores = {
        blue: {
            bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/30',
            text: 'text-blue-600 dark:text-blue-400',
            titulo: 'text-blue-700 dark:text-blue-300'
        },
        green: {
            bg: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30',
            text: 'text-green-600 dark:text-green-400',
            titulo: 'text-green-700 dark:text-green-300'
        },
        purple: {
            bg: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/30',
            text: 'text-purple-600 dark:text-purple-400',
            titulo: 'text-purple-700 dark:text-purple-300'
        },
        orange: {
            bg: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 hover:bg-orange-100 dark:hover:bg-orange-900/30',
            text: 'text-orange-600 dark:text-orange-400',
            titulo: 'text-orange-700 dark:text-orange-300'
        }
    };

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Acciones Rápidas</h2>

            <div className="grid grid-cols-2 gap-4">
                {acciones.map((accion, index) => {
                    const Icono = accion.icon;
                    const colorConfig = colores[accion.color as keyof typeof colores];

                    return (
                        <Link
                            key={index}
                            href={accion.href}
                            className={`p-4 border rounded-lg text-center transition-colors ${colorConfig.bg}`}
                        >
                            <Icono className={`text-xl mx-auto mb-2 ${colorConfig.text}`} />
                            <p className={`font-semibold text-sm ${colorConfig.titulo}`}>
                                {accion.titulo}
                            </p>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}