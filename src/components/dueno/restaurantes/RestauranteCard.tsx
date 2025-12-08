// src/components/dueno/restaurantes/RestauranteCard.tsx
'use client';

import Link from 'next/link';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import type { RestauranteCardProps } from '@/src/types/restaurantes';

export default function RestauranteCard({ restaurante }: RestauranteCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
            {/* Header con logo y estado */}
            <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 uppercase">{restaurante.nombre}</h3>
                        <div className="flex items-center mt-1">
                            <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${restaurante.esta_abierto
                                    ? 'bg-green-100 text-green-800 border border-green-200'
                                    : 'bg-red-100 text-red-800 border border-red-200'
                                    }`}
                            >
                                <Clock className="w-3 h-3 mr-1" />
                                {restaurante.esta_abierto ? 'Abierto' : 'Cerrado'}
                            </span>
                        </div>
                    </div>


                </div>

                {/* Información del restaurante */}
                <div className="space-y-3">
                    <div className="flex items-start">
                        <MapPin className="w-4 h-4 text-gray-400 mt-1 mr-2 shrink-0" />
                        <p className="text-sm text-gray-600">{restaurante.direccion}</p>
                    </div>

                    {restaurante.telefono && (
                        <div className="flex items-center">
                            <Phone className="w-4 h-4 text-gray-400 mr-2" />
                            <p className="text-sm text-gray-600">{restaurante.telefono}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer con botón */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <Link
                    href={`/dueno/restaurantes/${restaurante.slug}/dashboard`}
                    className="inline-flex items-center justify-center w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 group"
                >
                    Ver Restaurante
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}