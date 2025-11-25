"use client";

import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useCallback } from "react";
import Image from "next/image";
import { FaStore, FaPhone, FaMapMarkerAlt, FaLink, FaImage, FaTruck, FaSpinner, FaPlus, FaClock, FaTrash, FaUpload } from "react-icons/fa";
import { useCrearRestaurante } from "@/src/hooks/dueno/restaurantes/useCrearRestaurante";
import { crearRestauranteSchemaExtendido, type CrearRestauranteInputExtendido, type CrearRestauranteFormValues } from "@/src/schemas/restaurantes/crear-restaurante-schema";

// Componentes shadcn/ui
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";


// Componentes personalizados
import PageHeader from "../../ui/PageHeader";

type DireccionSugerencia = {
    descripcion: string;
    lat: number;
    lng: number;
};

const DIAS_SEMANA = [
    { value: "lunes", label: "Lunes" },
    { value: "martes", label: "Martes" },
    { value: "miercoles", label: "Miércoles" },
    { value: "jueves", label: "Jueves" },
    { value: "viernes", label: "Viernes" },
    { value: "sabado", label: "Sábado" },
    { value: "domingo", label: "Domingo" },
];

export default function CrearRestauranteFormMejorado() {
    const { crear, isPending } = useCrearRestaurante();
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [direccionSugerencias, setDireccionSugerencias] = useState<DireccionSugerencia[]>([]);
    const [buscandoDireccion, setBuscandoDireccion] = useState(false);

    const form = useForm<CrearRestauranteFormValues>({
        resolver: zodResolver(crearRestauranteSchemaExtendido),
        defaultValues: {
            nombre: "",
            telefono: "",
            direccion: "",
            slug: "",
            lat: null,
            lng: null,
            valor_envio_base: 2000,
            distancia_base_km: 1,
            valor_km_adicional: 2000,
            radio_entrega_metros: 5000,
            horarios: [
                {
                    dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
                    hora_apertura: "08:00",
                    hora_cierre: "22:00",
                    activo: true,
                },
            ],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "horarios",
    });

    // Manejar cambio de logo
    const handleLogoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Por favor selecciona una imagen válida");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("La imagen no debe superar los 2MB");
            return;
        }

        setLogoFile(file);

        const reader = new FileReader();
        reader.onloadend = () => {
            setLogoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    }, []);

    // Buscar dirección con Google Places (simulado)
    const buscarDireccion = useCallback(async (query: string) => {
        if (query.length < 3) {
            setDireccionSugerencias([]);
            return;
        }

        setBuscandoDireccion(true);

        // TODO: Integrar con Google Places API
        setTimeout(() => {
            const sugerencias: DireccionSugerencia[] = [
                {
                    descripcion: `${query} - Bogotá, Colombia`,
                    lat: 4.60971,
                    lng: -74.08175,
                },
                {
                    descripcion: `Calle 123 #45-67, ${query}, Bogotá`,
                    lat: 4.65981,
                    lng: -74.05757,
                },
            ];
            setDireccionSugerencias(sugerencias);
            setBuscandoDireccion(false);
        }, 500);
    }, []);

    const seleccionarDireccion = (sugerencia: DireccionSugerencia) => {
        form.setValue("direccion", sugerencia.descripcion);
        form.setValue("lat", sugerencia.lat);
        form.setValue("lng", sugerencia.lng);
        setDireccionSugerencias([]);
    };

    // Generar slug automático desde nombre
    const generarSlug = (nombre: string) => {
        return nombre
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    };

    const nombreActual = useWatch({ control: form.control, name: "nombre" });
    const slugActual = useWatch({ control: form.control, name: "slug" });

    const handleGenerarSlug = () => {
        if (nombreActual) {
            form.setValue("slug", generarSlug(nombreActual));
        }
    };

    const handleFormSubmit = async (data: CrearRestauranteFormValues) => {
        const parsedData: CrearRestauranteInputExtendido = crearRestauranteSchemaExtendido.parse(data);
        const dataConLogo = {
            ...parsedData,
            logoFile,
        };

        await crear(dataConLogo);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 p-6">
            <PageHeader
                titulo="Crear Nuevo Restaurante 🏪"
                subtitulo="Configura tu restaurante con ubicación, horarios y parámetros de entrega"
                icono={<FaStore className="text-2xl text-orange-600 dark:text-orange-400" />}

            />

            <div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleFormSubmit)}>
                        <Card >
                            <CardContent className="p-8 space-y-8">
                                {/* SECCIÓN: INFORMACIÓN BÁSICA */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3 pb-4 border-b">
                                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                                            <FaStore className="text-primary text-lg" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold">Información Básica</h2>
                                            <p className="text-muted-foreground text-sm">
                                                Datos principales del restaurante
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        {/* Nombre */}
                                        <div className="lg:col-span-2">
                                            <FormField
                                                control={form.control}
                                                name="nombre"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nombre del Restaurante *</FormLabel>
                                                        <div className="relative">
                                                            <FaStore className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                            <FormControl>
                                                                <Input
                                                                    placeholder="Mis Carnitas"
                                                                    className="pl-10 h-12"
                                                                    disabled={isPending}
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                        </div>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        {/* Slug */}
                                        <div className="lg:col-span-2">
                                            <FormField
                                                control={form.control}
                                                name="slug"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>URL del Restaurante (slug) *</FormLabel>
                                                        <div className="space-y-2">
                                                            <div className="text-xs text-muted-foreground">
                                                                Ejemplo: www.miscarnitas.com/
                                                                <strong className="text-primary">{slugActual || "restrepo"}</strong>
                                                            </div>
                                                            <div className="flex gap-2">
                                                                <div className="relative flex-1">
                                                                    <FaLink className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                    <FormControl>
                                                                        <Input
                                                                            placeholder="restrepo"
                                                                            className="pl-10 h-12"
                                                                            disabled={isPending}
                                                                            {...field}
                                                                        />
                                                                    </FormControl>
                                                                </div>
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    onClick={handleGenerarSlug}
                                                                    disabled={isPending}
                                                                >
                                                                    Auto-generar
                                                                </Button>
                                                            </div>
                                                        </div>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        {/* Logo */}
                                        <div className="lg:col-span-2">
                                            <Label className="text-sm font-semibold">Logo del Restaurante</Label>
                                            <div className="flex items-start gap-4 mt-2">
                                                {/* Preview */}
                                                <div className="relative w-32 h-32 border-2 border-dashed border-muted rounded-xl flex items-center justify-center overflow-hidden bg-muted/50">
                                                    {logoPreview ? (
                                                        <Image
                                                            src={logoPreview}
                                                            alt="Logo preview"
                                                            fill
                                                            sizes="128px"
                                                            className="object-cover"
                                                            priority
                                                        />
                                                    ) : (
                                                        <FaImage className="text-muted-foreground text-3xl" />
                                                    )}
                                                </div>

                                                {/* Upload button */}
                                                <div className="flex-1">
                                                    <Label
                                                        htmlFor="logo-upload"
                                                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl cursor-pointer hover:bg-primary/90 transition"
                                                    >
                                                        <FaUpload />
                                                        Seleccionar Logo
                                                    </Label>
                                                    <Input
                                                        id="logo-upload"
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleLogoChange}
                                                        className="hidden"
                                                        disabled={isPending}
                                                    />
                                                    <p className="text-xs text-muted-foreground mt-2">
                                                        Formatos: JPG, PNG, WebP. Máximo 2MB
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Teléfono */}
                                        <div>
                                            <FormField
                                                control={form.control}
                                                name="telefono"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Teléfono *</FormLabel>
                                                        <div className="relative">
                                                            <FaPhone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                            <FormControl>
                                                                <Input
                                                                    placeholder="+57 300 123 4567"
                                                                    className="pl-10 h-12"
                                                                    disabled={isPending}
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                        </div>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        {/* Dirección con autocompletado */}
                                        <div className="relative">
                                            <FormField
                                                control={form.control}
                                                name="direccion"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Dirección *</FormLabel>
                                                        <div className="relative">
                                                            <FaMapMarkerAlt className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                            <FormControl>
                                                                <Input
                                                                    placeholder="Calle 123 #45-67"
                                                                    className="pl-10 h-12"
                                                                    disabled={isPending}
                                                                    {...field}
                                                                    onChange={(e) => {
                                                                        field.onChange(e);
                                                                        buscarDireccion(e.target.value);
                                                                    }}
                                                                />
                                                            </FormControl>
                                                        </div>

                                                        {/* Estado de búsqueda */}
                                                        {buscandoDireccion && (
                                                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                                                                <FaSpinner className="animate-spin" />
                                                                Buscando dirección...
                                                            </div>
                                                        )}

                                                        {/* Sugerencias de dirección */}
                                                        {direccionSugerencias.length > 0 && !buscandoDireccion && (
                                                            <div className="absolute z-10 w-full mt-2 bg-background border rounded-xl shadow-lg max-h-48 overflow-y-auto">
                                                                {direccionSugerencias.map((sug, idx) => (
                                                                    <Button
                                                                        key={idx}
                                                                        type="button"
                                                                        variant="ghost"
                                                                        onClick={() => seleccionarDireccion(sug)}
                                                                        className="w-full justify-start h-auto p-3"
                                                                    >
                                                                        <p className="text-sm text-left">{sug.descripcion}</p>
                                                                    </Button>
                                                                ))}
                                                            </div>
                                                        )}
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* SECCIÓN: HORARIOS */}
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between pb-4 border-b">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                                                <FaClock className="text-primary text-lg" />
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold">Horarios de Atención</h2>
                                                <p className="text-muted-foreground text-sm">
                                                    Configura rangos de días con diferentes horarios
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            onClick={() =>
                                                append({
                                                    dias: [],
                                                    hora_apertura: "08:00",
                                                    hora_cierre: "22:00",
                                                    activo: true,
                                                })
                                            }
                                            disabled={isPending}
                                        >
                                            <FaPlus className="mr-2" />
                                            Agregar Rango
                                        </Button>
                                    </div>

                                    {fields.map((field, index) => (
                                        <Card key={field.id} className="bg-muted/50">
                                            <CardContent className="p-6 space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-semibold">Rango #{index + 1}</h3>
                                                    {fields.length > 1 && (
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => remove(index)}
                                                            disabled={isPending}
                                                        >
                                                            <FaTrash className="h-4 w-4 text-destructive" />
                                                        </Button>
                                                    )}
                                                </div>

                                                {/* Selección de días */}
                                                <FormField
                                                    control={form.control}
                                                    name={`horarios.${index}.dias`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Días</FormLabel>
                                                            <div className="flex flex-wrap gap-2">
                                                                {DIAS_SEMANA.map((dia) => (
                                                                    <div key={dia.value} className="flex items-center space-x-2">
                                                                        <Checkbox
                                                                            id={`${field.name}-${dia.value}`}
                                                                            checked={field.value?.includes(dia.value)}
                                                                            onCheckedChange={(checked) => {
                                                                                const updatedValue = checked
                                                                                    ? [...(field.value || []), dia.value]
                                                                                    : field.value?.filter((value: string) => value !== dia.value);
                                                                                field.onChange(updatedValue);
                                                                            }}
                                                                            disabled={isPending}
                                                                        />
                                                                        <Label
                                                                            htmlFor={`${field.name}-${dia.value}`}
                                                                            className="text-sm font-normal cursor-pointer"
                                                                        >
                                                                            {dia.label}
                                                                        </Label>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                {/* Horas */}
                                                <div className="grid grid-cols-2 gap-4">
                                                    <FormField
                                                        control={form.control}
                                                        name={`horarios.${index}.hora_apertura`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Hora Apertura</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type="time"
                                                                        disabled={isPending}
                                                                        {...field}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        name={`horarios.${index}.hora_cierre`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Hora Cierre</FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type="time"
                                                                        disabled={isPending}
                                                                        {...field}
                                                                    />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>

                                {/* SECCIÓN: CONFIGURACIÓN DE ENVÍO */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3 pb-4 border-b">
                                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                                            <FaTruck className="text-primary text-lg" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold">Configuración de Envío</h2>
                                            <p className="text-muted-foreground text-sm">
                                                Parámetros para el servicio de delivery
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        <FormField
                                            control={form.control}
                                            name="valor_envio_base"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Valor Base (COP)</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            disabled={isPending}
                                                            {...field}
                                                            onChange={(e) => field.onChange(e.target.valueAsNumber)}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="distancia_base_km"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Distancia Base (km)</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            step="0.1"
                                                            disabled={isPending}
                                                            {...field}
                                                            onChange={(e) => field.onChange(e.target.valueAsNumber)}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="valor_km_adicional"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Valor km Extra (COP)</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            disabled={isPending}
                                                            {...field}
                                                            onChange={(e) => field.onChange(e.target.valueAsNumber)}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="radio_entrega_metros"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Radio (metros)</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            disabled={isPending}
                                                            {...field}
                                                            onChange={(e) => field.onChange(e.target.valueAsNumber)}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </div>

                                {/* BOTÓN DE SUBMIT */}
                                <div className="pt-6 border-t">
                                    <Button
                                        type="submit"
                                        disabled={isPending}
                                        className="w-full h-12 text-lg"
                                    >
                                        {isPending ? (
                                            <>
                                                <FaSpinner className="animate-spin mr-2" />
                                                Creando Restaurante...
                                            </>
                                        ) : (
                                            <>
                                                <FaPlus className="mr-2" />
                                                Crear Restaurante
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </form>
                </Form>
            </div>
        </div>
    );
}