'use client';

// Componente: ListaPersonal - Muestra lista de perfiles de usuario con búsqueda
// Ubicación: app/(private)/dueno/personal/components/ListaPersonal.tsx

import { useState, useEffect } from 'react';
import { PersonalCard } from './PersonalCard';
import { Users, Search, Loader2, X, AlertCircle, UserPlus, UserCheck, UserX } from 'lucide-react';
import { useObtenerPersonal } from '@/src/hooks/dueno/personal/useObtenerPersonal';
import { Header } from '../../layout/Header';
import Link from 'next/link';
import { LoadingOverlay } from '@/src/components/ui/LoadingOverlay';

export function ListaPersonal() {
    const { personal, loading, error, busqueda, buscarPersonal, cargarPersonal, totalCount } = useObtenerPersonal();
    const [terminoBusqueda, setTerminoBusqueda] = useState(busqueda);

    // Debug: Mostrar información en consola
    useEffect(() => {
        console.log('📊 Estado actual:', {
            personalCargado: personal.length,
            totalEnDB: totalCount,
            loading,
            error,
            busqueda
        });
    }, [personal, totalCount, loading, error, busqueda]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        buscarPersonal(terminoBusqueda);
    };

    const handleClearSearch = () => {
        setTerminoBusqueda('');
        buscarPersonal('');
    };

    // Contar personal activo e inactivo
    const personalActivo = personal.filter(p => p.activo).length;
    const personalInactivo = personal.length - personalActivo;

    return (
        <>
            <LoadingOverlay
                isLoading={loading}
                message="Cargando información del personal..."
            />

            <div className="min-h-screen bg-gray-50">
                <Header
                    icon={<Users className="text-white text-lg" />}
                    title="Gestión de Personal"
                    subtitle="Administra y gestiona todo tu personal desde un solo lugar"
                    onBack={() => window.history.back()}
                    actions={
                        <Link
                            href="/dueno/personal/crear"
                            className="inline-flex items-center px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors shadow-lg"
                        >
                            <UserPlus className="w-4 h-4 mr-2" />
                            Agregar Nuevo Personal
                        </Link>
                    }
                />

                {/* Contenido Principal */}
                <div className="px-6 py-8">
                    {/* Alerta de debug (solo si hay discrepancia) */}
                    {!loading && totalCount !== undefined && totalCount > personal.length && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3 mb-6">
                            <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <h3 className="font-medium text-yellow-900">Advertencia de permisos</h3>
                                <p className="text-sm text-yellow-700 mt-1">
                                    Se encontraron <strong>{totalCount}</strong> perfiles en la base de datos,
                                    pero solo se están mostrando <strong>{personal.length}</strong>.
                                    Esto puede deberse a políticas de seguridad (RLS) en Supabase.
                                </p>
                                <button
                                    onClick={() => console.log('Perfiles cargados:', personal)}
                                    className="mt-2 text-sm text-yellow-800 underline hover:text-yellow-900"
                                >
                                    Ver detalles en consola
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Búsqueda */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
                        <form onSubmit={handleSearch} className="space-y-4">
                            <div>
                                <label htmlFor="busqueda" className="block text-sm font-medium text-gray-700 mb-2">
                                    Buscar perfiles
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="busqueda"
                                        type="text"
                                        value={terminoBusqueda}
                                        onChange={(e) => setTerminoBusqueda(e.target.value)}
                                        placeholder="Buscar por nombre, teléfono o email..."
                                        className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    />
                                    {terminoBusqueda && (
                                        <button
                                            type="button"
                                            onClick={handleClearSearch}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        >
                                            <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        </button>
                                    )}
                                </div>
                                <p className="mt-2 text-sm text-gray-500">
                                    Presiona Enter para buscar
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                >
                                    {loading ? 'Buscando...' : 'Buscar'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleClearSearch}
                                    disabled={loading}
                                    className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Limpiar
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Estadísticas rápidas */}
                    {!loading && !error && personal.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Total Personal</p>
                                        <p className="text-2xl font-bold text-gray-900 mt-1">{personal.length}</p>
                                    </div>
                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                        <Users className="w-5 h-5 text-orange-500" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Activos</p>
                                        <p className="text-2xl font-bold text-green-600 mt-1">{personalActivo}</p>
                                        {personal.length > 0 && (
                                            <p className="text-xs text-green-600 mt-1">
                                                {Math.round((personalActivo / personal.length) * 100)}% del total
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                        <UserCheck className="w-5 h-5 text-green-500" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Inactivos</p>
                                        <p className="text-2xl font-bold text-red-600 mt-1">{personalInactivo}</p>
                                        {personal.length > 0 && (
                                            <p className="text-xs text-red-600 mt-1">
                                                {Math.round((personalInactivo / personal.length) * 100)}% del total
                                            </p>
                                        )}
                                    </div>
                                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                        <UserX className="w-5 h-5 text-red-500" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Lista de personal */}
                    {!loading && !error && (
                        <>
                            {personal.length === 0 ? (
                                <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
                                    <div className="max-w-md mx-auto">
                                        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Users className="w-10 h-10 text-orange-500" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                                            {busqueda ? 'No se encontraron resultados' : 'No hay personal registrado'}
                                        </h3>
                                        <p className="text-gray-600 mb-4">
                                            {busqueda
                                                ? 'Intenta con otros términos de búsqueda.'
                                                : 'Comienza agregando miembros a tu equipo para gestionar tus restaurantes.'}
                                        </p>
                                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                            <Link
                                                href="/dueno/personal/crear"
                                                className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors shadow-sm"
                                            >
                                                <UserPlus className="w-5 h-5 mr-2" />
                                                Agregar Primer Miembro
                                            </Link>
                                            <button
                                                onClick={() => cargarPersonal()}
                                                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                                            >
                                                <Loader2 className="w-5 h-5 mr-2" />
                                                Recargar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {/* Grid de personal */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {personal.map((persona) => (
                                            <PersonalCard
                                                key={`${persona.id}-${persona.restaurante_id}`}
                                                persona={persona}
                                            />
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