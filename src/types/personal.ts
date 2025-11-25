// src/types/personal.ts
import { Rol } from "../constants/roles";

export interface Personal {
    id: string;
    usuario_id: string;
    restaurante_id: string;
    rol: Rol;
    nombre: string;
    telefono: string;
    activo: boolean;
    esta_en_reparto: boolean;
    creado_en: string;
    email?: string;
    restaurante?: Restaurante;
    restaurantes?: Restaurante & { dueno_id: string; logo_url: string | null };
    entregas?: Entrega[];
    ordenes_aceptadas?: OrdenAceptada[];
    propinas?: Propina[];
    estadisticas?: Estadisticas;
}

export interface Entrega {
    id: string;
    orden_id: string;
    asignada_en: string;
    recogida_en: string | null;
    entregada_en: string | null;
    estado: 'asignada' | 'recogida' | 'en_camino' | 'entregada';
    notas: string | null;
    ordenes?: {
        id: string;
        nombre_cliente: string;
        telefono_cliente: string;
        direccion_entrega: string | null;
        total: number;
        estado: string;
        creada_en: string;
        tipo: 'domicilio' | 'mesa';
    } | null;
}

export interface OrdenAceptada {
    id: string;
    nombre_cliente: string;
    telefono_cliente: string;
    direccion_entrega?: string | null;
    total: number;
    estado: string;
    tipo?: 'domicilio' | 'mesa';
    creada_en: string;
    subtotal?: number;
    descuento?: number;
    costo_envio?: number;
}

export interface Propina {
    id: string;
    monto: number;
    metodo: 'efectivo' | 'tarjeta' | 'transferencia';
    tipo: 'mesero' | 'repartidor';
    creada_en: string;
    ordenes?: {
        id: string;
        nombre_cliente: string;
        total?: number;
        tipo?: 'domicilio' | 'mesa';
    } | null;
}

export interface Estadisticas {
    entregas: {
        total: number;
        completadas: number;
        enProceso: number;
        canceladas: number;
        tasaExito: number;
        tiempoPromedioMinutos: number;
    };
    ordenes: {
        total: number;
        porTipo: {
            domicilio: number;
            mesa: number;
        };
        totalVentas: number;
        ticketPromedio: number;
    };
    propinas: {
        total: number;
        cantidad: number;
        promedio: number;
        porTipo: {
            efectivo: number;
            tarjeta: number;
            transferencia: number;
        };
    };
}

export interface CreatePersonalData {
    nombre: string;
    email: string;
    telefono: string;
    rol: Rol;
    restaurante_id: string;
    activo: boolean;
    esta_en_reparto: boolean;
    password: string;
}

export interface Restaurante {
    id: string;
    nombre: string;
    direccion: string;
    telefono: string;
}