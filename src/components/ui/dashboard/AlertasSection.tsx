// src/components/dashboard/AlertasSection.tsx
import Link from 'next/link';
import { FaExclamationTriangle, FaClock, FaStore, FaChartLine } from "react-icons/fa";



interface AlertasSectionProps {
    metricas?: {
        ordenesPendientes: number;
        crecimientoTotal: number;
    } | null; // ← Aceptar null
    restaurantes: Array<{
        id: string;
        esta_abierto: boolean;
    }>;
}

export default function AlertasSection({ metricas, restaurantes }: AlertasSectionProps) {
    const alertas = [];

    // Alerta de órdenes pendientes
    if (metricas && metricas.ordenesPendientes > 0) {
        alertas.push({
            tipo: 'warning',
            icono: FaClock,
            titulo: 'Órdenes pendientes',
            mensaje: `Tienes ${metricas.ordenesPendientes} órdenes pendientes de procesar`,
            accion: {
                texto: 'Revisar',
                href: '/dueno/ordenes'
            }
        });
    }

    // Alerta de restaurantes cerrados
    const restaurantesCerrados = restaurantes.filter(r => !r.esta_abierto).length;
    if (restaurantesCerrados > 0) {
        alertas.push({
            tipo: 'info',
            icono: FaStore,
            titulo: 'Restaurantes cerrados',
            mensaje: `${restaurantesCerrados} restaurantes están cerrados`,
            accion: {
                texto: 'Gestionar',
                href: '/dueno/restaurantes'
            }
        });
    }

    // Alerta de disminución en ingresos
    if (metricas && metricas.crecimientoTotal < 0) {
        alertas.push({
            tipo: 'error',
            icono: FaChartLine,
            titulo: 'Disminución en ingresos',
            mensaje: `Los ingresos han disminuido un ${Math.abs(metricas.crecimientoTotal)}% respecto al día anterior`,
            accion: {
                texto: 'Analizar',
                href: '/dueno/reportes'
            }
        });
    }

    const estilosAlertas = {
        warning: {
            bg: 'bg-yellow-50 dark:bg-yellow-900/20',
            border: 'border-yellow-200 dark:border-yellow-800',
            text: 'text-yellow-800 dark:text-yellow-300',
            icon: 'text-yellow-600 dark:text-yellow-400'
        },
        info: {
            bg: 'bg-blue-50 dark:bg-blue-900/20',
            border: 'border-blue-200 dark:border-blue-800',
            text: 'text-blue-800 dark:text-blue-300',
            icon: 'text-blue-600 dark:text-blue-400'
        },
        error: {
            bg: 'bg-red-50 dark:bg-red-900/20',
            border: 'border-red-200 dark:border-red-800',
            text: 'text-red-800 dark:text-red-300',
            icon: 'text-red-600 dark:text-red-400'
        }
    };

    if (alertas.length === 0) {
        return null;
    }

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
            <div className="flex items-center gap-2 mb-4">
                <FaExclamationTriangle className="text-orange-500" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Alertas del Sistema</h2>
            </div>

            <div className="space-y-3">
                {alertas.map((alerta, index) => {
                    const Icono = alerta.icono;
                    const estilos = estilosAlertas[alerta.tipo as keyof typeof estilosAlertas];

                    return (
                        <div key={index} className={`flex items-center justify-between p-3 rounded-lg border ${estilos.bg} ${estilos.border}`}>
                            <div className="flex items-center gap-3">
                                <Icono className={estilos.icon} />
                                <div>
                                    <p className={`font-medium ${estilos.text}`}>
                                        {alerta.titulo}
                                    </p>
                                    <p className={`text-sm ${estilos.text}`}>
                                        {alerta.mensaje}
                                    </p>
                                </div>
                            </div>
                            <Link
                                href={alerta.accion.href}
                                className={`hover:underline text-sm font-medium ${estilos.text}`}
                            >
                                {alerta.accion.texto}
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}