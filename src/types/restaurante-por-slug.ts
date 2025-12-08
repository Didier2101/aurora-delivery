// src/types/restaurante-por-slug.ts
export interface RestauranteDetalle {
    id: string;
    dueno_id: string;
    nombre: string;
    slug: string;
    logo_url: string | null;
    direccion: string;
    telefono: string | null;
    lat: number | null;
    lng: number | null;
    esta_abierto: boolean;
    valor_envio_base: number;
    distancia_base_km: number;
    valor_km_adicional: number;
    radio_entrega_metros: number;
    creado_en: string;
    actualizado_en: string;
    horarios?: HorarioRestaurante[];
    categorias?: CategoriaRestaurante[];
    personal?: PersonalRestaurante[];
    estadisticas?: EstadisticasRestaurante;
}

export interface HorarioRestaurante {
    id: string;
    dia: string;
    hora_apertura: string;
    hora_cierre: string;
    activo: boolean;
}

export interface CategoriaRestaurante {
    id: string;
    nombre: string;
    descripcion: string | null;
    activa: boolean;
    productos_count: number;
}

export interface PersonalRestaurante {
    id: string;
    nombre: string;
    rol: string;
    telefono: string | null;
    activo: boolean;
}

export interface OrdenReciente {
    id: string;
    cliente_nombre: string;
    tipo: string;
    estado: string;
    total: number;
    creada_en: string;
    productos_count: number;
}

export interface ProductoMasVendido {
    id: string;
    nombre: string;
    cantidad: number;
    porcentaje: number;
}

export interface RolesPersonal {
    dueño: number;
    administrador: number;
    cajero: number;
    mesero: number;
    cocinero: number;
    repartidor: number;
}

export interface EstadisticasRestaurante {
    total_ordenes: number;
    ordenes_hoy: number;
    ordenes_pendientes: number;
    ventas_totales: number;
    ventas_hoy: number;
    promedio_ticket: number;
    clientes_activos: number;
    productos_activos: number;
    ordenes_recientes: OrdenReciente[];
    productos_mas_vendidos: ProductoMasVendido[];
    roles_personal: RolesPersonal;
}

export interface ObtenerRestaurantePorSlugResponse {
    data: RestauranteDetalle | null;
    error: string | null;
}