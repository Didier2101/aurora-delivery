// src/hooks/useLogin.ts
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/src/store/authStore";
import type { LoginData } from "@/src/schemas/auth/loginSchema";
import { RUTAS_POR_ROL } from "@/src/constants/rutas";
import Swal from "sweetalert2";
import { loginAction } from "@/src/actions/auth/loginAction";

export function useLogin() {
    const router = useRouter();
    const setUser = useAuthStore(state => state.setUser);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (data: LoginData) => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await loginAction(data);

            if (result.success && result.user) {
                // Guardar en Zustand
                setUser(result.user);

                console.log("✅ [USE_LOGIN] Usuario autenticado:", {
                    nombre: result.user.nombre,
                    tipo: result.user.tipo
                });

                // ✅ SOLUCIÓN: Verificar que el tipo existe en RUTAS_POR_ROL
                const tipo = result.user.tipo as keyof typeof RUTAS_POR_ROL;
                const ruta = RUTAS_POR_ROL[tipo];

                console.log("📍 [USE_LOGIN] Redirigiendo a:", ruta);
                router.push(ruta);
            } else {
                // ✅ USAR SWAL PARA ERRORES
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: result.message || "Error en el login",
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                });
                setError(result.message || "Error en el login");
            }
        } catch (err) {
            const errorMessage = "Error de conexión";
            // ✅ USAR SWAL PARA ERRORES
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: errorMessage,
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
            });
            setError(errorMessage);
            console.error("❌ [USE_LOGIN] Error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        login,
        isLoading,
        error
    };
}