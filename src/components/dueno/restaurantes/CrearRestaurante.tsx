'use client';

import { useCreateRestaurante } from '@/src/hooks/dueno/restaurantes/useCreateRestaurante';
import Image from 'next/image';
import { useState, useRef } from 'react';
import Swal from 'sweetalert2';
import { GooglePlacesAutocomplete } from '../../google/GooglePlacesAutocomplete';
import {
    FaStore,
    FaImage,
    FaInfoCircle,
    FaLink,
    FaMapMarkerAlt,
    FaPhone,
    FaTruck,
    FaDollarSign,
    FaRuler,
    FaCircle,
    FaMagic,
    FaTimes,
    FaCheck,
} from 'react-icons/fa';
import { Header } from '../../layout/Header';
import { LoadingOverlay } from '../../ui/LoadingOverlay';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CrearRestauranteInput, crearRestauranteSchema } from '@/src/schemas/restaurantes/crearRestauranteSchema';
import { LoadingSpinner } from '../../ui/LoadingSpinner';

interface SelectedLocation {
    lat: number;
    lng: number;
    address: string;
}

export function CrearRestaurante() {
    const {
        isLoading,
        crearRestaurante,
        generateSlugFromName,
        validateSlugInput,
        validateImage
    } = useCreateRestaurante();

    const [slugPreview, setSlugPreview] = useState<string>('');
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);
    const [addressInput, setAddressInput] = useState<string>('');

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Configurar react-hook-form con Zod
    const {
        register,
        handleSubmit,
        setValue,
        control,
        trigger,
        formState: { errors, isSubmitting }
    } = useForm<CrearRestauranteInput>({
        resolver: zodResolver(crearRestauranteSchema),
        defaultValues: {
            nombre: '',
            slug: '',
            direccion: '',
            telefono: '',
            valor_envio_base: 2000,
            distancia_base_km: 1,
            valor_km_adicional: 2000,
            radio_entrega_metros: 5000,
        },
        mode: 'onChange'
    });

    // Observar cambios en el nombre para generar slug
    const nombre = useWatch({
        control,
        name: 'nombre',
        defaultValue: ''
    });

    const onSubmit = async (data: CrearRestauranteInput) => {
        // Validar slug
        const slugValidation = validateSlugInput(data.slug);
        if (!slugValidation.isValid) {
            Swal.fire({
                icon: 'warning',
                title: 'Slug inválido',
                text: slugValidation.error,
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Corregir'
            });
            return;
        }

        // Validar ubicación
        if (!selectedLocation) {
            Swal.fire({
                icon: 'warning',
                title: 'Ubicación requerida',
                text: 'Por favor selecciona una ubicación válida del autocomplete',
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Entendido'
            });
            return;
        }

        // Validar imagen
        if (!selectedImage) {
            const confirm = await Swal.fire({
                icon: 'question',
                title: '¿Continuar sin imagen?',
                text: 'Puedes subir una imagen más tarde, pero es recomendable tener una imagen para tu restaurante',
                showCancelButton: true,
                confirmButtonText: 'Continuar',
                cancelButtonText: 'Cancelar',
                confirmButtonColor: '#f97316',
                cancelButtonColor: '#6b7280'
            });

            if (!confirm.isConfirmed) {
                return;
            }
        }

        // Preparar datos para enviar
        const submitFormData = new FormData();

        // Añadir campos del formulario
        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                submitFormData.append(key, value.toString());
            }
        });

        // Añadir coordenadas
        submitFormData.append('lat', selectedLocation.lat.toString());
        submitFormData.append('lng', selectedLocation.lng.toString());

        // Añadir dirección del lugar seleccionado
        submitFormData.append('direccion', selectedLocation.address);

        // Añadir imagen si existe
        if (selectedImage) {
            submitFormData.append('imagen', selectedImage);
        }

        // Llamar a la función de creación
        await crearRestaurante(submitFormData);
    };

    const handleNombreChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const nombre = event.target.value;
        setValue('nombre', nombre);

        if (nombre) {
            const generatedSlug = generateSlugFromName(nombre);
            setValue('slug', generatedSlug);
            setSlugPreview(generatedSlug);
            trigger('slug');
        } else {
            setSlugPreview('');
        }
    };

    const handleSlugChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const slug = event.target.value;
        setValue('slug', slug);
        setSlugPreview(slug);
        trigger('slug');
    };

    const handleGenerateSlug = (): void => {
        if (!nombre) {
            Swal.fire({
                icon: 'warning',
                title: 'Nombre requerido',
                text: 'Primero ingresa el nombre del restaurante',
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Entendido'
            });
            return;
        }

        const generatedSlug = generateSlugFromName(nombre);
        setValue('slug', generatedSlug, { shouldValidate: true });
        setSlugPreview(generatedSlug);

        Swal.fire({
            icon: 'success',
            title: 'Slug generado',
            text: `El slug "${generatedSlug}" ha sido generado automáticamente`,
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Perfecto',
            timer: 2000,
            timerProgressBar: true
        });
    };

    const handlePlaceSelect = (place: google.maps.places.PlaceResult): void => {
        if (place.geometry?.location) {
            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            const address = place.formatted_address || '';

            setSelectedLocation({ lat, lng, address });
            setAddressInput(address);
            setValue('direccion', address, { shouldValidate: true });

            Swal.fire({
                icon: 'success',
                title: 'Ubicación confirmada',
                text: 'Las coordenadas se han establecido automáticamente',
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Perfecto',
                timer: 2000,
                timerProgressBar: true
            });
        }
    };

    const handleAddressChange = (value: string): void => {
        setAddressInput(value);
        setValue('direccion', value);

        if (!value.trim()) {
            setSelectedLocation(null);
        }
    };

    const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const file = event.target.files?.[0];
        if (!file) return;

        const validation = validateImage(file);
        if (!validation.isValid) {
            Swal.fire({
                icon: 'error',
                title: 'Imagen inválida',
                text: validation.error,
                confirmButtonColor: '#f97316',
                confirmButtonText: 'Entendido'
            });
            return;
        }

        setSelectedImage(file);

        const reader = new FileReader();
        reader.onload = (e) => {
            setImagePreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);

        Swal.fire({
            icon: 'success',
            title: 'Imagen cargada',
            text: 'La imagen se ha cargado correctamente y será convertida a WebP',
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Perfecto',
            timer: 2000,
            timerProgressBar: true
        });
    };

    const removeImage = (): void => {
        setSelectedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

        Swal.fire({
            icon: 'info',
            title: 'Imagen removida',
            text: 'La imagen ha sido removida del formulario',
            confirmButtonColor: '#f97316',
            confirmButtonText: 'Entendido',
            timer: 1500,
            timerProgressBar: true
        });
    };

    return (
        <>
            {/* Loading Overlay - Se muestra cuando isLoading es true */}
            <LoadingOverlay
                isLoading={isLoading || isSubmitting}
                message="Creando restaurante..."
            />

            <div className="min-h-screen bg-gray-50">
                <Header
                    icon={<FaStore className="text-white text-lg" />}
                    title="Crear Nuevo Restaurante"
                    subtitle="Completa la información básica"
                    onBack={() => window.history.back()}
                    actions={
                        <button
                            disabled={isLoading}
                            type="submit"
                            form="crear-restaurante-form"
                            className="px-8 py-3.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
                        >
                            {isLoading ? (
                                <>
                                    <LoadingSpinner size="sm" color="white" />
                                    Guardando...
                                </>
                            ) : (
                                'Guardar'
                            )}
                        </button>
                    }
                />

                {/* Form Content */}
                <div className="px-6 py-8">
                    <form
                        id="crear-restaurante-form"
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6">
                        {/* Grid de 2 columnas */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Columna Izquierda - Imagen */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
                                    <div className="flex items-center gap-2 mb-4">
                                        <FaImage className="text-orange-500 text-lg" />
                                        <h2 className="text-lg font-semibold text-gray-900">Imagen del Restaurante</h2>
                                    </div>

                                    <div className="space-y-4">
                                        {imagePreview ? (
                                            <div className="relative">
                                                <Image
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    width={400}
                                                    height={400}
                                                    className="w-full h-64 rounded-lg object-cover border-2 border-gray-200"
                                                    unoptimized={true}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={removeImage}
                                                    className="absolute top-3 right-3 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                                                >
                                                    <FaTimes />
                                                </button>
                                            </div>
                                        ) : (
                                            <div
                                                className="w-full h-64 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                                                onClick={() => fileInputRef.current?.click()}
                                            >
                                                <FaImage className="text-gray-400 text-4xl mb-3" />
                                                <span className="text-gray-500 text-sm font-medium">Click para subir imagen</span>
                                                <span className="text-gray-400 text-xs mt-1">o arrastra aquí</span>
                                            </div>
                                        )}

                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageSelect}
                                            className="hidden"
                                            disabled={isLoading || isSubmitting}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            disabled={isLoading || isSubmitting}
                                            className="w-full py-2.5 px-4 border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <FaImage />
                                            {imagePreview ? 'Cambiar Imagen' : 'Seleccionar Imagen'}
                                        </button>

                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                            <p className="text-xs text-blue-700 flex items-start gap-2">
                                                <FaInfoCircle className="shrink-0 mt-0.5" />
                                                <span>Formatos: JPEG, PNG, WebP, GIF. Máximo 5MB. Se convertirá automáticamente a WebP para optimización.</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Columna Derecha - Formulario */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Información Básica */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center gap-2 mb-6">
                                        <FaInfoCircle className="text-orange-500 text-lg" />
                                        <h2 className="text-lg font-semibold text-gray-900">Información Básica</h2>
                                    </div>

                                    <div className="grid grid-cols-2 gap-5">
                                        {/* Fila 1: Nombre y Teléfono */}
                                        <div>
                                            <label htmlFor="nombre" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaStore className="text-gray-400" />
                                                Nombre del Restaurante *
                                            </label>
                                            <input
                                                {...register('nombre')}
                                                type="text"
                                                id="nombre"
                                                onChange={handleNombreChange}
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.nombre ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                placeholder="Ej: Restaurante El Buen Sabor"
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.nombre && (
                                                <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                    <FaTimes className="shrink-0" />
                                                    {errors.nombre.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="telefono" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaPhone className="text-gray-400" />
                                                Teléfono de Contacto *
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

                                        {/* Fila 2: Slug y Dirección */}
                                        <div className="col-span-2">
                                            <div className="grid grid-cols-2 gap-5">
                                                {/* Slug */}
                                                <div>
                                                    <label htmlFor="slug" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                        <FaLink className="text-gray-400" />
                                                        Slug (URL) *
                                                    </label>
                                                    <div className="flex gap-2">
                                                        <input
                                                            {...register('slug')}
                                                            type="text"
                                                            id="slug"
                                                            onChange={handleSlugChange}
                                                            className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors font-mono text-sm disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.slug ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                                }`}
                                                            placeholder="ej: restaurante-el-buen-sabor"
                                                            disabled={isLoading || isSubmitting}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={handleGenerateSlug}
                                                            disabled={isLoading || isSubmitting}
                                                            className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium shadow-sm shrink-0"
                                                        >
                                                            <FaMagic />
                                                            Generar
                                                        </button>
                                                    </div>
                                                    {errors.slug && (
                                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                            <FaTimes className="shrink-0" />
                                                            {errors.slug.message}
                                                        </p>
                                                    )}
                                                    {slugPreview && !errors.slug && (
                                                        <div className="mt-2 flex items-center gap-2 text-green-600 text-sm">
                                                            <FaCheck className="shrink-0" />
                                                            <span>restaurantapp.com/{slugPreview}</span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Dirección */}
                                                <div>
                                                    <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                        <FaMapMarkerAlt className="text-gray-400" />
                                                        Dirección *
                                                    </label>
                                                    <GooglePlacesAutocomplete
                                                        onPlaceSelect={handlePlaceSelect}
                                                        value={addressInput}
                                                        onChange={handleAddressChange}
                                                        disabled={isLoading || isSubmitting}
                                                    />
                                                    {errors.direccion && (
                                                        <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                                                            <FaTimes className="shrink-0" />
                                                            {errors.direccion.message}
                                                        </p>
                                                    )}
                                                    {selectedLocation && (
                                                        <div className="mt-2 flex items-center gap-2 text-green-600 text-sm bg-green-50 p-3 rounded-lg border border-green-200">
                                                            <FaCheck className="shrink-0" />
                                                            <span>
                                                                Ubicación confirmada: {selectedLocation.lat.toFixed(6)}, {selectedLocation.lng.toFixed(6)}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Configuración de Delivery */}
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center gap-2 mb-6">
                                        <FaTruck className="text-orange-500 text-lg" />
                                        <h2 className="text-lg font-semibold text-gray-900">Configuración de Delivery</h2>
                                    </div>

                                    <div className="grid grid-cols-4 gap-5">
                                        {/* Valor Base Envío */}
                                        <div>
                                            <label htmlFor="valor_envio_base" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaDollarSign className="text-gray-400" />
                                                Valor Base ($)
                                            </label>
                                            <input
                                                {...register('valor_envio_base', { valueAsNumber: true })}
                                                type="number"
                                                id="valor_envio_base"
                                                min="0"
                                                step="100"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.valor_envio_base ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.valor_envio_base && (
                                                <p className="mt-2 text-sm text-red-600">{errors.valor_envio_base.message}</p>
                                            )}
                                        </div>

                                        {/* Distancia Base */}
                                        <div>
                                            <label htmlFor="distancia_base_km" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaRuler className="text-gray-400" />
                                                Distancia Base (km)
                                            </label>
                                            <input
                                                {...register('distancia_base_km', { valueAsNumber: true })}
                                                type="number"
                                                id="distancia_base_km"
                                                min="0.1"
                                                step="0.1"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.distancia_base_km ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.distancia_base_km && (
                                                <p className="mt-2 text-sm text-red-600">{errors.distancia_base_km.message}</p>
                                            )}
                                        </div>

                                        {/* Valor Km Adicional */}
                                        <div>
                                            <label htmlFor="valor_km_adicional" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaDollarSign className="text-gray-400" />
                                                Valor Km Adic. ($)
                                            </label>
                                            <input
                                                {...register('valor_km_adicional', { valueAsNumber: true })}
                                                type="number"
                                                id="valor_km_adicional"
                                                min="0"
                                                step="100"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.valor_km_adicional ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.valor_km_adicional && (
                                                <p className="mt-2 text-sm text-red-600">{errors.valor_km_adicional.message}</p>
                                            )}
                                        </div>

                                        {/* Radio de Entrega */}
                                        <div>
                                            <label htmlFor="radio_entrega_metros" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                                <FaCircle className="text-gray-400" />
                                                Radio Entrega (m)
                                            </label>
                                            <input
                                                {...register('radio_entrega_metros', { valueAsNumber: true })}
                                                type="number"
                                                id="radio_entrega_metros"
                                                min="500"
                                                step="100"
                                                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed ${errors.radio_entrega_metros ? 'border-red-300 bg-red-50' : 'border-gray-300'
                                                    }`}
                                                disabled={isLoading || isSubmitting}
                                            />
                                            {errors.radio_entrega_metros && (
                                                <p className="mt-2 text-sm text-red-600">{errors.radio_entrega_metros.message}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Botón de Crear Restaurante */}
                                {/* <div className="flex justify-end pt-6">
                                    <button
                                        type="submit"
                                        disabled={isLoading || isSubmitting}
                                        className="px-8 py-3.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px]"
                                    >
                                        {isLoading || isSubmitting ? (
                                            <>
                                                <FaSpinner className="animate-spin" />
                                                Creando...
                                            </>
                                        ) : (
                                            <>
                                                <FaPlus />
                                                Crear Restaurante
                                            </>
                                        )}
                                    </button>
                                </div> */}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}