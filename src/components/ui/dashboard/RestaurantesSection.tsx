// src/components/dashboard/RestaurantesSection.tsx
import Link from 'next/link';
import Image from 'next/image';
import { FaStore, FaMapMarkerAlt, FaPhone, FaMoneyBillWave, FaChartLine, FaClock, FaEye, FaPlus } from "react-icons/fa";

interface Restaurante {
    id: string;
    nombre: string;
    direccion: string;
    telefono: string;
    logo_url: string | null;
    esta_abierto: boolean;
    ingresosHoy: number;
    crecimiento: number;
    ordenesPendientes: number;
    slug: string;
}

interface RestaurantesSectionProps {
    restaurantes: Restaurante[];
}

export default function RestaurantesSection({ restaurantes }: RestaurantesSectionProps) {
    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Mis Restaurantes</h2>
                <Link
                    href="/dueno/restaurantes"
                    className="text-orange-600 text-sm font-semibold hover:text-orange-700 transition-colors"
                >
                    Ver todos ({restaurantes.length})
                </Link>
            </div>

            <div className="space-y-4">
                {restaurantes.length === 0 ? (
                    <div className="text-center py-8">
                        <div className="text-gray-400 text-4xl mb-2">🍽️</div>
                        <p className="text-gray-500 dark:text-gray-400">No tienes restaurantes aún</p>
                    </div>
                ) : (
                    restaurantes.map((restaurante) => (
                        <div key={restaurante.id} className="bg-gray-50 dark:bg-zinc-700 rounded-lg p-4 border border-gray-200 dark:border-zinc-600">
                            <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-3 flex-1">
                                    {restaurante.logo_url ? (
                                        <Image
                                            src={restaurante.logo_url}
                                            alt={`Logo de ${restaurante.nombre}`}
                                            width={48}
                                            height={48}
                                            className="rounded-lg object-cover"
                                            unoptimized
                                        />
                                    ) : (
                                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                                            <FaStore className="text-orange-600 dark:text-orange-400 text-lg" />
                                        </div>
                                    )}

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                                                {restaurante.nombre}
                                            </h3>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${restaurante.esta_abierto
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                                                }`}>
                                                {restaurante.esta_abierto ? 'Abierto' : 'Cerrado'}
                                            </span>
                                        </div>

                                        <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <FaMapMarkerAlt className="text-xs" />
                                                <span className="truncate">{restaurante.direccion}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <FaPhone className="text-xs" />
                                                <span>{restaurante.telefono}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 mt-3 text-xs">
                                            <div className="flex items-center gap-1">
                                                <FaMoneyBillWave className="text-green-500" />
                                                <span className="font-medium">${restaurante.ingresosHoy.toLocaleString()}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <FaChartLine className={restaurante.crecimiento >= 0 ? "text-green-500" : "text-red-500"} />
                                                <span className={restaurante.crecimiento >= 0 ? "text-green-600" : "text-red-600"}>
                                                    {restaurante.crecimiento >= 0 ? '+' : ''}{restaurante.crecimiento}%
                                                </span>
                                            </div>
                                            {restaurante.ordenesPendientes > 0 && (
                                                <div className="flex items-center gap-1">
                                                    <FaClock className="text-orange-500" />
                                                    <span className="text-orange-600">{restaurante.ordenesPendientes} pendientes</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <Link
                                    href={`/dueno/restaurantes/${restaurante.slug}`}
                                    className="ml-4 bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors whitespace-nowrap flex items-center gap-1"
                                >
                                    <FaEye className="text-xs" />
                                    Ver
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-zinc-600">
                <Link
                    href="/dueno/restaurantes/nuevo"
                    className="w-full flex items-center justify-center gap-2 bg-orange-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-orange-700 transition-colors duration-200"
                >
                    <FaPlus className="text-sm" />
                    {restaurantes.length === 0 ? 'Crear Mi Primer Restaurante' : 'Agregar Nuevo Restaurante'}
                </Link>
            </div>
        </div>
    );
}