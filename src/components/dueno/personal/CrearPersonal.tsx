// src/components/dueno/personal/CrearPersonal.tsx
'use client';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCrearPersonal } from '@/src/hooks/dueno/personal/useCrearPersonal';
import { useRestaurantesParaAsignacion } from '@/src/hooks/dueno/personal/useRestaurantesParaAsignacion';
import { LoadingOverlay } from '@/src/components/ui/LoadingOverlay';
import {
    crearPersonalSchema,
    type CrearPersonalInput,
    ROLES_LABELS,
    ROLES_DESCRIPCIONES,
    ROLES_DISPONIBLES
} from '@/src/schemas/personal/crearPersonalSchema';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/src/components/layout/Header';
import { LoadingSpinner } from '@/src/components/ui/LoadingSpinner';
import Swal from 'sweetalert2';
import {
    FaUserPlus,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaUserTag,
    FaStore,
    FaCheck,
    FaTimes,
    FaArrowLeft,
    FaBuilding,
    FaMapMarkerAlt,
    FaInfoCircle,

    FaIdCard
} from 'react-icons/fa';

export default function CrearPersonal() {
    const { crearPersonal, isLoading, error } = useCrearPersonal();
    const { restaurantes, isLoading: isLoadingRestaurantes, error: errorRestaurantes } = useRestaurantesParaAsignacion();

    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        setValue,
        setError: setFormError,
        trigger,
        formState: { errors, isSubmitting },
    } = useForm<CrearPersonalInput>({
        resolver: zodResolver(crearPersonalSchema),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
            nombreCompleto: '',
            telefono: '',
            restaurantesIds: [],
            activo: true,
            permisos: {},
        },
    });

    const restaurantesIds = useWatch({ control, name: 'restaurantesIds' });
    const rolSeleccionado = useWatch({ control, name: 'rol' });
    const activo = useWatch({ control, name: 'activo' });

    const handleRestauranteToggle = (restauranteId: string): void => {
        const currentIds = restaurantesIds || [];
        const isSelected = currentIds.includes(restauranteId);

        const newIds = isSelected
            ? currentIds.filter(id => id !== restauranteId)
            : [...currentIds, restauranteId];

        setValue('restaurantesIds', newIds, { shouldValidate: true });
        trigger('restaurantesIds');
    };

    const handleSelectAll = (): void => {
        const currentIds = restaurantesIds || [];
        const allSelected = currentIds.length === restaurantes.length;

        setValue(
            'restaurantesIds',
            allSelected ? [] : restaurantes.map(r => r.id),
            { shouldValidate: true }
        );
        trigger('restaurantesIds');

        Swal.fire({
            icon: 'success',
            title: allSelected ? 'Todos deseleccionados' : 'Todos seleccionados',
            text: allSelected
                ? 'Se han deseleccionado todos los restaurantes'
                : `Se han seleccionado ${restaurantes.length} restaurantes`,
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Perfecto',
            timer: 1500,
            timerProgressBar: true
        });
    };

    const onSubmit = async (data: CrearPersonalInput): Promise<void> => {
        // Validar que se haya seleccionado al menos un restaurante
        if (!data.restaurantesIds || data.restaurantesIds.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Restaurantes requeridos',
                text: 'Debes seleccionar al menos un restaurante para asignar al personal',
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Entendido'
            });
            return;
        }

        const success = await crearPersonal(data);

        if (!success && error?.toLowerCase().includes('email')) {
            setFormError('email', {
                type: 'manual',
                message: error,
            });

            Swal.fire({
                icon: 'error',
                title: 'Error de email',
                text: error,
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Corregir'
            });
        }
    };

    if (isLoadingRestaurantes) {
        return <LoadingOverlay isLoading={true} message="Cargando restaurantes..." />;
    }

    if (errorRestaurantes) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header
                    icon={<FaUserPlus className="text-white text-lg" />}
                    title="Crear Personal"
                    subtitle="Registrar nuevo miembro del equipo"
                    onBack={() => window.history.back()}
                />

                <div className="px-6 py-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center shadow-sm">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                                <FaTimes className="text-red-500 text-2xl" />
                            </div>
                            <div className="text-red-600 text-xl font-semibold mb-3">
                                {errorRestaurantes}
                            </div>
                            <p className="text-gray-600 mb-6">
                                Necesitas crear al menos un restaurante antes de poder asignar personal.
                            </p>
                            <Link
                                href="/dueno/restaurantes/nuevo"
                                className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-lg transition-colors shadow-lg"
                            >
                                <FaBuilding />
                                Crear Restaurante
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>


            <div className="min-h-screen bg-gray-50">
                <Header
                    icon={<FaUserPlus className="text-white text-lg" />}
                    title="Crear Nuevo Personal"
                    subtitle="Registra un nuevo miembro del equipo y asígnalo a restaurantes"
                    onBack={() => window.history.back()}
                    actions={
                        <button
                            type="submit"
                            form="crear-personal-form"
                            disabled={isLoading || isSubmitting || !restaurantesIds?.length}
                            className="px-8 py-3.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
                        >
                            {isLoading || isSubmitting ? (
                                <>
                                    <LoadingSpinner size="sm" color="white" />
                                    Guardando...
                                </>
                            ) : (
                                <>
                                    <FaUserPlus />
                                    Crear Personal
                                </>
                            )}
                        </button>
                    }
                />

                {/* Form Content */}
                <div className="px-6 py-8">
                    <form
                        id="crear-personal-form"
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Columna Izquierda - Información de Cuenta */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Información Personal */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center gap-2 mb-6">
                                        <FaIdCard className="text-orange-500 text-lg" />
                                        <h2 className="text-lg font-semibold text-gray-900">Información Personal</h2>
                                    </div>

                                    <div className="grid grid-cols-2 gap-5">
                                        {/* Nombre Completo */}
                                        <div className="col-span-2">
                                            <label htmlFor="nombreCompleto" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaUser className="text-gray-400" />
                                                Nombre Completo *
                                            </label>
                                            <input
                                                {...register('nombreCompleto')}
                                                type="text"
                                                id="nombreCompleto"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.nombreCompleto ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                placeholder="Ej: Juan Pérez Rodríguez"
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.nombreCompleto && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                    <FaTimes className="shrink-0" />
                                                    {errors.nombreCompleto.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaEnvelope className="text-gray-400" />
                                                Email *
                                            </label>
                                            <input
                                                {...register('email')}
                                                type="email"
                                                id="email"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                placeholder="Ej: juan.perez@ejemplo.com"
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.email && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                    <FaTimes className="shrink-0" />
                                                    {errors.email.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Teléfono */}
                                        <div>
                                            <label htmlFor="telefono" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaPhone className="text-gray-400" />
                                                Teléfono *
                                            </label>
                                            <input
                                                {...register('telefono')}
                                                type="tel"
                                                id="telefono"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.telefono ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                placeholder="Ej: +57 300 123 4567"
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.telefono && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                    <FaTimes className="shrink-0" />
                                                    {errors.telefono.message}
                                                </p>
                                            )}
                                        </div>

                                        {/* Contraseña */}
                                        <div className="col-span-2">
                                            <label htmlFor="password" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaLock className="text-gray-400" />
                                                Contraseña *
                                            </label>
                                            <div className="relative">
                                                <input
                                                    {...register('password')}
                                                    type={showPassword ? 'text' : 'password'}
                                                    id="password"
                                                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed pr-12 ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                        }`}
                                                    placeholder="Mínimo 6 caracteres"
                                                    disabled={isLoading || isSubmitting}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    disabled={isLoading || isSubmitting}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                                                >
                                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                                </button>
                                            </div>
                                            {errors.password && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                    <FaTimes className="shrink-0" />
                                                    {errors.password.message}
                                                </p>
                                            )}
                                            <p className="text-xs text-gray-500 mt-2">
                                                La contraseña será enviada al usuario para su primer acceso
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Rol y Asignación */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center gap-2 mb-6">
                                        <FaUserTag className="text-orange-500 text-lg" />
                                        <h2 className="text-lg font-semibold text-gray-900">Rol y Asignación</h2>
                                    </div>

                                    <div className="space-y-6">
                                        {/* Rol */}
                                        <div>
                                            <label htmlFor="rol" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaUserTag className="text-gray-400" />
                                                Rol del Personal *
                                            </label>
                                            <select
                                                {...register('rol')}
                                                id="rol"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.rol ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                disabled={isLoading || isSubmitting}
                                            >
                                                <option value="">Selecciona un rol</option>
                                                {ROLES_DISPONIBLES.map((rol) => (
                                                    <option key={rol} value={rol}>
                                                        {ROLES_LABELS[rol]}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.rol && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                    <FaTimes className="shrink-0" />
                                                    {errors.rol.message}
                                                </p>
                                            )}

                                            {/* Descripción del rol */}
                                            {rolSeleccionado && (
                                                <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-4">
                                                    <p className="text-sm text-blue-700">
                                                        <span className="font-semibold">Descripción:</span>{' '}
                                                        {ROLES_DESCRIPCIONES[rolSeleccionado]}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Estado Activo */}
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-3 h-3 rounded-full ${activo ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                                <div>
                                                    <span className="font-medium text-gray-900">
                                                        Estado del Usuario
                                                    </span>
                                                    <p className="text-sm text-gray-600">
                                                        {activo
                                                            ? 'Activo - Puede iniciar sesión y realizar tareas'
                                                            : 'Inactivo - No puede acceder al sistema'}
                                                    </p>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    {...register('activo')}
                                                    type="checkbox"
                                                    className="sr-only peer"
                                                    disabled={isLoading || isSubmitting}
                                                />
                                                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute  after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Columna Derecha - Restaurantes */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
                                    <div className="flex items-center gap-2 mb-4">
                                        <FaStore className="text-orange-500 text-lg" />
                                        <h2 className="text-lg font-semibold text-gray-900">Restaurantes Asignados</h2>
                                    </div>

                                    <div className="space-y-4">
                                        {/* Contador y seleccionar todos */}
                                        <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                                            <div>
                                                <span className="font-semibold text-gray-900">
                                                    {restaurantesIds?.length || 0} / {restaurantes.length} seleccionados
                                                </span>
                                                {errors.restaurantesIds && (
                                                    <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                                                        <FaTimes className="shrink-0 text-xs" />
                                                        {errors.restaurantesIds.message}
                                                    </p>
                                                )}
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handleSelectAll}
                                                disabled={isLoading || isSubmitting}
                                                className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
                                            >
                                                {restaurantesIds?.length === restaurantes.length
                                                    ? 'Deseleccionar Todos'
                                                    : 'Seleccionar Todos'}
                                            </button>
                                        </div>

                                        {/* Lista de restaurantes */}
                                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                                            {restaurantes.map((restaurante) => {
                                                const isSelected = restaurantesIds?.includes(restaurante.id) || false;

                                                return (
                                                    <div
                                                        key={restaurante.id}
                                                        className={`border-2 rounded-xl p-3 cursor-pointer transition-all hover:border-orange-300 ${isSelected
                                                            ? 'border-orange-500 bg-orange-50'
                                                            : 'border-gray-200 hover:bg-gray-50'
                                                            }`}
                                                        onClick={() => handleRestauranteToggle(restaurante.id)}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            {/* Checkbox */}
                                                            <div className="mt-1">
                                                                <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${isSelected
                                                                    ? 'bg-orange-500 border-orange-500'
                                                                    : 'border-gray-300'
                                                                    }`}>
                                                                    {isSelected && (
                                                                        <FaCheck className="text-white text-xs" />
                                                                    )}
                                                                </div>
                                                            </div>

                                                            {/* Logo */}
                                                            {restaurante.logo_url && (
                                                                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-gray-100 border border-gray-200">
                                                                    <Image
                                                                        src={restaurante.logo_url}
                                                                        alt={`Logo de ${restaurante.nombre}`}
                                                                        width={56}
                                                                        height={56}
                                                                        className="w-full h-full object-cover"
                                                                    />
                                                                </div>
                                                            )}

                                                            {/* Información */}
                                                            <div className="flex-1 min-w-0">
                                                                <h3 className="font-semibold text-gray-900 truncate">
                                                                    {restaurante.nombre}
                                                                </h3>
                                                                <p className="text-sm text-gray-600 truncate flex items-center gap-1 mt-1">
                                                                    <FaMapMarkerAlt className="shrink-0 text-gray-400 text-xs" />
                                                                    {restaurante.direccion}
                                                                </p>
                                                                <div className="flex items-center gap-2 mt-2">
                                                                    <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${restaurante.esta_abierto
                                                                        ? 'bg-green-100 text-green-700'
                                                                        : 'bg-red-100 text-red-700'
                                                                        }`}>
                                                                        <div className={`w-1.5 h-1.5 rounded-full ${restaurante.esta_abierto ? 'bg-green-500' : 'bg-red-500'
                                                                            }`}></div>
                                                                        {restaurante.esta_abierto ? 'Abierto' : 'Cerrado'}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Información */}
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                            <p className="text-xs text-blue-700 flex items-start gap-2">
                                                <FaInfoCircle className="shrink-0 mt-0.5" />
                                                <span>
                                                    El personal podrá acceder a todos los restaurantes seleccionados.
                                                    Los permisos específicos dependerán del rol asignado.
                                                </span>
                                            </p>
                                        </div>

                                        {/* Validación */}
                                        {(!restaurantesIds || restaurantesIds.length === 0) && (
                                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                                                <p className="text-xs text-yellow-700 flex items-start gap-2">
                                                    <FaInfoCircle className="shrink-0 mt-0.5" />
                                                    <span>
                                                        Debes seleccionar al menos un restaurante para crear el personal.
                                                    </span>
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Botones de Acción (Móvil) */}
                        <div className="lg:hidden flex gap-4 mt-6">
                            <Link
                                href="/dueno/personal"
                                className="flex-1 border-2 border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-500 font-medium px-6 py-3.5 rounded-lg transition-colors text-center flex items-center justify-center gap-2"
                            >
                                <FaArrowLeft />
                                Cancelar
                            </Link>
                            <button
                                type="submit"
                                disabled={isLoading || isSubmitting || !restaurantesIds?.length}
                                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isLoading || isSubmitting ? (
                                    <>
                                        <LoadingSpinner size="sm" color="white" />
                                        Creando...
                                    </>
                                ) : (
                                    <>
                                        <FaUserPlus />
                                        Crear Personal
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}