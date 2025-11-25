import { useSyncExternalStore } from "react";

/**
 * Hook que retorna true cuando el componente está montado en el cliente.
 * Útil para prevenir hydration mismatches en componentes con estado del navegador.
 * Usa useSyncExternalStore para evitar warnings de setState en effects.
 */
export function useMounted() {
    return useSyncExternalStore(
        () => () => { }, // subscribe (no-op porque el valor nunca cambia)
        () => true, // getSnapshot en cliente
        () => false // getServerSnapshot en servidor
    );
}