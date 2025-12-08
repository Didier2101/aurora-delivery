'use client';

// Custom Hook: useObtenerPersonal - Maneja búsqueda de perfiles de usuario
// Ubicación: app/(private)/dueno/personal/hooks/useObtenerPersonal.ts

import { useState, useCallback, useEffect } from 'react';
import Swal from 'sweetalert2';
import { PerfilUsuario } from '@/src/types/personal';
import { obtenerPersonalAction } from '@/src/actions/dueno/personal/obtenerPersonalAction';

export function useObtenerPersonal() {
    const [personal, setPersonal] = useState<PerfilUsuario[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [busqueda, setBusqueda] = useState('');
    const [totalCount, setTotalCount] = useState<number | undefined>(undefined);

    const cargarPersonal = useCallback(async (terminoBusqueda?: string) => {
        setLoading(true);
        setError(null);

        try {
            const resultado = await obtenerPersonalAction(terminoBusqueda);

            if (resultado.success && resultado.data) {
                setPersonal(resultado.data);
                setTotalCount(resultado.totalCount);

                // Debug en consola
                console.log(`✅ Personal cargado:`, {
                    mostrados: resultado.data.length,
                    totalDB: resultado.totalCount,
                    busqueda: terminoBusqueda || 'ninguna'
                });

                // Advertencia si hay discrepancia
                if (resultado.totalCount && resultado.totalCount > resultado.data.length) {
                    console.warn(
                        `⚠️ ADVERTENCIA: Se encontraron ${resultado.totalCount} perfiles en la DB, ` +
                        `pero solo se están mostrando ${resultado.data.length}. ` +
                        `Revisa las políticas RLS en Supabase.`
                    );
                }
            } else {
                throw new Error(resultado.error || 'Error al cargar personal');
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
            setError(errorMessage);
            console.error('❌ Error al cargar personal:', err);

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: `No se pudo cargar la lista: ${errorMessage}`,
                confirmButtonColor: '#f97316',
            });
        } finally {
            setLoading(false);
        }
    }, []);

    const buscarPersonal = useCallback((termino: string) => {
        setBusqueda(termino);
        cargarPersonal(termino);
    }, [cargarPersonal]);

    // Cargar personal al inicio
    useEffect(() => {
        cargarPersonal();
    }, [cargarPersonal]);

    return {
        personal,        // Perfiles mostrados
        loading,         // Estado de carga
        error,           // Mensaje de error
        busqueda,        // Término de búsqueda actual
        cargarPersonal,  // Función para recargar
        buscarPersonal,  // Función para buscar
        totalCount       // Total en la base de datos
    };
}