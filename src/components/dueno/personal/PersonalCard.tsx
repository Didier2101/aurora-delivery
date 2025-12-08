'use client';

// Componente: PersonalCard - Muestra tarjeta de personal del restaurante
// Ubicación: app/(private)/dueno/personal/components/PersonalCard.tsx

import Link from 'next/link';
import { PerfilUsuario } from '@/src/types/personal';
import { User, Phone, Calendar, ArrowRight } from 'lucide-react';

interface PersonalCardProps {
    persona: PerfilUsuario;
}

export function PersonalCard({ persona }: PersonalCardProps) {
    // Colores según rol (basado en tabla restaurante_usuarios.rol)
    const rolColores: Record<string, string> = {
        'dueño': 'bg-purple-100 text-purple-800',
        'administrador': 'bg-blue-100 text-blue-800',
        'cajero': 'bg-pink-100 text-pink-800',
        'mesero': 'bg-green-100 text-green-800',
        'cocinero': 'bg-orange-100 text-orange-800',
        'repartidor': 'bg-yellow-100 text-yellow-800'
    };

    const color = rolColores[persona.tipo] || 'bg-gray-100 text-gray-800';
    const rolLabel = persona.tipo.charAt(0).toUpperCase() + persona.tipo.slice(1);
    const fecha = new Date(persona.creado_en).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <Link
            href={`/dueno/personal/${persona.id}`}
            className="block bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:border-orange-300 transition-all group"
        >
            <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="shrink-0">
                    <div className={`w-12 h-12 ${persona.activo ? 'bg-orange-100 group-hover:bg-orange-200' : 'bg-gray-100'
                        } rounded-full flex items-center justify-center transition-colors`}>
                        <User className={`w-6 h-6 ${persona.activo ? 'text-orange-600' : 'text-gray-400'
                            }`} />
                    </div>
                </div>

                {/* Contenido */}
                <div className="flex-1 min-w-0">
                    {/* Nombre y rol */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className={`text-lg font-semibold truncate group-hover:text-orange-600 transition-colors uppercase ${persona.activo ? 'text-gray-900' : 'text-gray-500'
                            }`}>
                            {persona.nombre_completo}
                        </h3>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${color}`}>
                            {rolLabel}
                        </span>
                    </div>

                    {/* Estado */}
                    <div className="flex items-center gap-2 mb-2">
                        {persona.activo ? (
                            <div className="inline-flex items-center gap-1.5 text-green-700 bg-green-50 px-2 py-1 rounded text-xs font-medium">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                Activo
                            </div>
                        ) : (
                            <div className="inline-flex items-center gap-1.5 text-red-700 bg-red-100 px-2 py-1 rounded text-xs font-medium">
                                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                Inactivo
                            </div>
                        )}
                    </div>

                    {/* Información */}
                    <div className="space-y-2">

                        {persona.telefono && persona.telefono.trim() !== '' && (
                            <div className="flex items-center gap-2 text-gray-600">
                                <Phone className="w-4 h-4 shrink-0" />
                                <span className="text-sm">{persona.telefono}</span>
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <Calendar className="w-4 h-4 shrink-0" />
                            <span>Desde {fecha}</span>
                        </div>
                    </div>

                    {/* Indicador de ver más */}
                    <div className="mt-3 flex items-center gap-1 text-orange-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Ver detalles
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </Link>
    );
}