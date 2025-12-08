// src/components/dueno/restaurantes/MisRestaurantes.tsx
'use client';

import Link from 'next/link';
import { FaStore, FaPlus, FaSync, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { useMisRestaurantes } from '@/src/hooks/dueno/restaurantes/useMisRestaurantes';
import RestauranteCard from './RestauranteCard';
import { Header } from '@/src/components/layout/Header';
import { LoadingOverlay } from '../../ui/LoadingOverlay';

export default function MisRestaurantes() {
    const { restaurantes, loading, error } = useMisRestaurantes();



    // Contar restaurantes abiertos y cerrados
    const restaurantesAbiertos = restaurantes.filter(r => r.esta_abierto).length;
    const restaurantesCerrados = restaurantes.length - restaurantesAbiertos;

    return (
        <>
            <LoadingOverlay
                isLoading={loading}
                message="Cargando información de todos los restaurantes..."
            />
            <div className="min-h-screen bg-gray-50">
                {/* Header actualizado según tu componente */}
                <Header
                    icon={<FaStore className="text-white text-lg" />}
                    title="Gestiona tus restaurantes"
                    subtitle="Administra y gestiona todos tus restaurantes desde un solo lugar"
                    onBack={() => window.history.back()}
                    actions={
                        <Link
                            href="/dueno/restaurantes/nuevo"
                            className="inline-flex items-center px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors shadow-lg"
                        >
                            <FaPlus className="w-4 h-4 mr-2" />
                            Crear Nuevo Restaurante
                        </Link>
                    }
                />
                {/* Contenido Principal */}
                <div className="px-6 py-8">
                    {/* Botón flotante para nuevo restaurante (alternativa al botón del Header) */}





                    {/* Estadísticas rápidas */}
                    {!loading && !error && restaurantes.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Total Restaurantes</p>
                                        <p className="text-2xl font-bold text-gray-900 mt-1">{restaurantes.length}</p>
                                    </div>
                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                        <FaStore className="w-5 h-5 text-orange-500" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Abiertos</p>
                                        <p className="text-2xl font-bold text-green-600 mt-1">{restaurantesAbiertos}</p>
                                        {restaurantes.length > 0 && (
                                            <p className="text-xs text-green-600 mt-1">
                                                {Math.round((restaurantesAbiertos / restaurantes.length) * 100)}% del total
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <FaCheckCircle className="w-5 h-5 text-green-500" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Cerrados</p>
                                        <p className="text-2xl font-bold text-red-600 mt-1">{restaurantesCerrados}</p>
                                        {restaurantes.length > 0 && (
                                            <p className="text-xs text-red-600 mt-1">
                                                {Math.round((restaurantesCerrados / restaurantes.length) * 100)}% del total
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                        <FaTimesCircle className="w-5 h-5 text-red-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Lista de restaurantes */}
                    {!loading && !error && (
                        <>
                            {restaurantes.length === 0 ? (
                                <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
                                    <div className="max-w-md mx-auto">
                                        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <FaStore className="w-10 h-10 text-orange-500" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                                            No tienes restaurantes aún
                                        </h3>
                                        <p className="text-gray-600 mb-4">
                                            Comienza creando tu primer restaurante para gestionar órdenes, menú, personal y más.
                                        </p>
                                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                            <Link
                                                href="/dueno/restaurantes/nuevo"
                                                className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors shadow-sm"
                                            >
                                                <FaPlus className="w-5 h-5 mr-2" />
                                                Crear Primer Restaurante
                                            </Link>
                                            <button
                                                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                                            >
                                                <FaSync className="w-5 h-5 mr-2" />
                                                Recargar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {/* Grid de restaurantes */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {restaurantes.map((restaurante) => (
                                            <RestauranteCard key={restaurante.id} restaurante={restaurante} />
                                        ))}
                                    </div>


                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </>

    );
}