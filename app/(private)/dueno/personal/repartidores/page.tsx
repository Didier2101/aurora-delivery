// app/(private)/dueno/personal/repartidores/page.tsx
"use client";

import { useState } from "react";
import { FaMotorcycle, FaMapMarkerAlt, FaClock, FaPhone, FaSearch } from "react-icons/fa";
import { ROLES } from "@/src/constants/roles";

const repartidoresEjemplo = [
    {
        id: "1",
        nombre: "Juan Pérez",
        telefono: "+57 300 123 4567",
        rol: ROLES.REPARTIDOR,
        activo: true,
        esta_en_reparto: true,
        ordenActual: "ORD-001",
        ubicacion: "Calle 123, Centro",
        tiempoPromedio: "25 min",
        calificacion: 4.8,
        vehiculo: "Moto Honda 125",
        entregasCompletadas: 45
    },
    {
        id: "2",
        nombre: "Ana Martínez",
        telefono: "+57 300 456 7890",
        rol: ROLES.REPARTIDOR,
        activo: true,
        esta_en_reparto: false,
        ordenActual: null,
        ubicacion: "Base",
        tiempoPromedio: "22 min",
        calificacion: 4.9,
        vehiculo: "Moto Yamaha 150",
        entregasCompletadas: 38
    },
    {
        id: "3",
        nombre: "Pedro Gómez",
        telefono: "+57 300 789 0123",
        rol: ROLES.REPARTIDOR,
        activo: false,
        esta_en_reparto: false,
        ordenActual: null,
        ubicacion: "No disponible",
        tiempoPromedio: "28 min",
        calificacion: 4.5,
        vehiculo: "Moto Suzuki 125",
        entregasCompletadas: 22
    }
];

export default function RepartidoresPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const repartidoresFiltrados = repartidoresEjemplo.filter(repartidor =>
        repartidor.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = {
        total: repartidoresEjemplo.length,
        activos: repartidoresEjemplo.filter(r => r.activo).length,
        enReparto: repartidoresEjemplo.filter(r => r.esta_en_reparto).length,
        disponibles: repartidoresEjemplo.filter(r => r.activo && !r.esta_en_reparto).length,
        totalEntregas: repartidoresEjemplo.reduce((sum, r) => sum + r.entregasCompletadas, 0)
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                        <FaMotorcycle className="text-blue-600 dark:text-blue-400" />
                        Gestión de Repartidores
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Control y monitoreo del equipo de delivery
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-zinc-700">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-zinc-700">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activos}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Activos</p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-zinc-700">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.enReparto}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">En Reparto</p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-zinc-700">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.disponibles}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Disponibles</p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-zinc-700">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalEntregas}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Total Entregas</p>
                        </div>
                    </div>
                </div>

                {/* Búsqueda */}
                <div className="bg-white dark:bg-zinc-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-zinc-700 mb-6">
                    <div className="relative max-w-md">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Buscar repartidores..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Lista de Repartidores */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {repartidoresFiltrados.map((repartidor) => (
                        <div key={repartidor.id} className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                        {repartidor.nombre}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">{repartidor.vehiculo}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${repartidor.activo
                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                            : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                        }`}>
                                        {repartidor.activo ? 'Activo' : 'Inactivo'}
                                    </span>
                                    {repartidor.esta_en_reparto && (
                                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                                            En reparto
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-3 mb-4">
                                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <FaPhone />
                                    <span>{repartidor.telefono}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <FaMapMarkerAlt />
                                    <span>{repartidor.ubicacion}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <FaClock />
                                    <span>Promedio: {repartidor.tiempoPromedio}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                    <FaMotorcycle />
                                    <span>Entregas: {repartidor.entregasCompletadas}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-1">
                                    <span className="text-yellow-500">★</span>
                                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                                        {repartidor.calificacion}
                                    </span>
                                </div>
                                {repartidor.ordenActual && (
                                    <span className="text-sm font-medium text-orange-600 dark:text-orange-400">
                                        Orden: {repartidor.ordenActual}
                                    </span>
                                )}
                            </div>

                            <div className="flex gap-2">
                                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Contactar
                                </button>
                                <button className="flex-1 border border-gray-300 dark:border-zinc-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                                    Editar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {repartidoresFiltrados.length === 0 && (
                    <div className="text-center py-12 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700">
                        <FaMotorcycle className="mx-auto text-gray-400 text-4xl mb-4" />
                        <p className="text-gray-500 dark:text-gray-400 text-lg">
                            No se encontraron repartidores
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}