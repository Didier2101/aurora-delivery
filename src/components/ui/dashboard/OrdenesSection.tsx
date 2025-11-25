// src/components/dashboard/OrdenesSection.tsx
import Link from 'next/link';
import { FaReceipt } from "react-icons/fa";
import { mapEstadoOrden } from '@/src/utils/estadosOrden';

interface Orden {
    id: string;
    cliente: string;
    restaurante: string;
    total: number;
    estado: string;
    tiempo: string;
}

interface OrdenesSectionProps {
    ordenes: Orden[];
}

export default function OrdenesSection({ ordenes }: OrdenesSectionProps) {
    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <FaReceipt className="text-orange-600" />
                Órdenes Recientes
            </h2>

            <div className="space-y-4">
                {ordenes.length === 0 ? (
                    <div className="text-center py-8">
                        <div className="text-gray-400 text-4xl mb-2">📦</div>
                        <p className="text-gray-500 dark:text-gray-400">No hay órdenes recientes</p>
                    </div>
                ) : (
                    ordenes.map((orden) => {
                        const estadoInfo = mapEstadoOrden(orden.estado);
                        return (
                            <div key={orden.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors">
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                                            #{orden.id.slice(0, 8)}
                                        </h4>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${estadoInfo.color}`}>
                                            {estadoInfo.texto}
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <p><strong>Cliente:</strong> {orden.cliente}</p>
                                        <p><strong>Restaurante:</strong> {orden.restaurante}</p>
                                        <div className="flex items-center justify-between">
                                            <span><strong>Total:</strong> ${orden.total.toLocaleString()}</span>
                                            <span className="text-xs text-gray-500">{orden.tiempo}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-zinc-600">
                <Link
                    href="/dueno/ordenes"
                    className="w-full text-center block bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 font-medium py-3 px-4 rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors duration-200"
                >
                    Ver Todas las Órdenes
                </Link>
            </div>
        </div>
    );
}