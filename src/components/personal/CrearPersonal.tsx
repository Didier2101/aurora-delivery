// src/components/crear-personal/CrearPersonal.tsx
'use client';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FaUserPlus, FaEnvelope, FaPhone, FaUserShield, FaMotorcycle, FaUserTie, FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';

import { ROLES } from '@/src/constants/roles';
import { Restaurante } from '@/src/types/personal';
import { CreatePersonalFormValues, CreatePersonalInput, createPersonalSchema } from '@/src/schemas/personal/personal';
import { useCrearPersonal } from '@/src/hooks/personal/useCrearPersonal';

interface CrearPersonalProps {
    restaurantes: Restaurante[];
    duenoId: string;
    onSuccess?: () => void;
    onCancel?: () => void;
}

const roles = [
    {
        value: ROLES.ADMINISTRADOR,
        label: "Administrador",
        icon: FaUserShield,
        description: "Acceso completo al sistema del restaurante",
    },
    {
        value: ROLES.REPARTIDOR,
        label: "Repartidor",
        icon: FaMotorcycle,
        description: "Solo gestión de entregas",
    },
    {
        value: ROLES.MESERO,
        label: "Mesero",
        icon: FaUserTie,
        description: "Atención en restaurante y toma de pedidos",
    },
];

export function CrearPersonal({
    restaurantes,
    duenoId,
    onCancel
}: CrearPersonalProps) {
    const [showPassword, setShowPassword] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        setValue,
        reset,
    } = useForm<CreatePersonalFormValues>({
        resolver: zodResolver(createPersonalSchema),
        defaultValues: {
            activo: true,
            esta_en_reparto: false,
            rol: ROLES.MESERO,
        },
    });

    const { isLoading, error, success, handleCreatePersonal, resetState } = useCrearPersonal({
        restaurantes,
        duenoId,
    });

    const selectedRol = useWatch({ control, name: 'rol' });

    const onSubmit = async (data: CreatePersonalFormValues) => {
        const parsedData: CreatePersonalInput = createPersonalSchema.parse(data);
        await handleCreatePersonal(parsedData);
    };

    const handleCancel = () => {
        reset();
        resetState();
        onCancel?.();
    };

    if (success) {
        return (
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-8 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaUserPlus className="text-2xl text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    ¡Personal Creado Exitosamente!
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Redirigiendo a la lista de personal...
                </p>
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={handleCancel}
                    className="p-2 bg-white dark:bg-zinc-800 rounded-lg border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
                >
                    <FaArrowLeft className="text-gray-600 dark:text-gray-400" />
                </button>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                        <FaUserPlus className="text-2xl text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Agregar Nuevo Miembro
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Completa la información para agregar un nuevo miembro al equipo
                        </p>
                    </div>
                </div>
            </div>

            {/* Formulario */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Información Personal */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Información Personal
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Nombre Completo *
                                </label>
                                <input
                                    {...register('nombre')}
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    placeholder="Ej: Juan Pérez García"
                                />
                                {errors.nombre && (
                                    <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Teléfono *
                                </label>
                                <div className="relative">
                                    <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        {...register('telefono')}
                                        type="tel"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="+57 300 123 4567"
                                    />
                                </div>
                                {errors.telefono && (
                                    <p className="mt-1 text-sm text-red-600">{errors.telefono.message}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Correo Electrónico *
                                </label>
                                <div className="relative">
                                    <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        {...register('email')}
                                        type="email"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="ejemplo@restaurante.com"
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Contraseña Temporal *
                                </label>
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                    <input
                                        {...register('password')}
                                        type={showPassword ? 'text' : 'password'}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="Mínimo 6 caracteres"
                                    />
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Selección de Restaurante */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Restaurante
                        </h3>
                        <select
                            {...register('restaurante_id')}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                            <option value="">Selecciona un restaurante</option>
                            {restaurantes.map((restaurante) => (
                                <option key={restaurante.id} value={restaurante.id}>
                                    {restaurante.nombre} - {restaurante.direccion}
                                </option>
                            ))}
                        </select>
                        {errors.restaurante_id && (
                            <p className="mt-1 text-sm text-red-600">{errors.restaurante_id.message}</p>
                        )}
                    </div>

                    {/* Selección de Rol */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Rol y Permisos
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {roles.map((rol) => (
                                <div
                                    key={rol.value}
                                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedRol === rol.value
                                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                                        : 'border-gray-300 dark:border-zinc-600 hover:border-orange-300 dark:hover:border-orange-400'
                                        }`}
                                    onClick={() => setValue('rol', rol.value)}
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <rol.icon
                                            className={`text-xl ${selectedRol === rol.value
                                                ? 'text-orange-600 dark:text-orange-400'
                                                : 'text-gray-400'
                                                }`}
                                        />
                                        <span
                                            className={`font-medium ${selectedRol === rol.value
                                                ? 'text-orange-900 dark:text-orange-300'
                                                : 'text-gray-900 dark:text-white'
                                                }`}
                                        >
                                            {rol.label}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {rol.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                        {errors.rol && (
                            <p className="mt-1 text-sm text-red-600">{errors.rol.message}</p>
                        )}
                    </div>

                    {/* Configuración Adicional */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Configuración Adicional
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <input
                                    {...register('activo')}
                                    type="checkbox"
                                    className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 dark:focus:ring-orange-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                />
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Miembro activo (puede acceder al sistema inmediatamente)
                                </label>
                            </div>

                            {selectedRol === ROLES.REPARTIDOR && (
                                <div className="flex items-center gap-3">
                                    <input
                                        {...register('esta_en_reparto')}
                                        type="checkbox"
                                        className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 dark:focus:ring-orange-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                    />
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Disponible para reparto
                                    </label>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Mensaje de error */}
                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                            <p className="text-red-800 dark:text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Botones de Acción */}
                    <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-zinc-600">
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isLoading}
                            className="px-6 py-3 border border-gray-300 dark:border-zinc-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <FaUserPlus />
                            {isLoading ? 'Creando...' : 'Agregar Miembro'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Información Adicional */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    💡 Información importante
                </h4>
                <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                    <li>• El nuevo miembro recibirá un correo con las instrucciones de acceso</li>
                    <li>• Los permisos se asignan automáticamente según el rol seleccionado</li>
                    <li>• La contraseña temporal debe ser cambiada en el primer acceso</li>
                    <li>• Los repartidores pueden ser marcados como disponibles para reparto</li>
                </ul>
            </div>
        </div>
    );
}