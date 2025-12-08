"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, type LoginData } from "@/src/schemas/auth/loginSchema";
import {
    FaUserCircle,
    FaLock,
    FaSignInAlt,
    FaSpinner,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";
import { useLogin } from "@/src/hooks/auth/useLogin";

export default function LoginForm() {
    // 1. Estado para controlar la visibilidad de la contraseña
    const [showPassword, setShowPassword] = useState(false);

    // ✅ CORRECCIÓN: Recibir isLoading del hook useLogin
    const { login, isLoading } = useLogin();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginData>({
        resolver: zodResolver(LoginSchema)
    });

    const onSubmit = (data: LoginData) => login(data);

    // 2. Función para alternar el estado
    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    return (
        <div className="w-full max-w-sm sm:max-w-md mx-auto">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full p-6 sm:p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl space-y-5 border border-gray-100 dark:border-zinc-800"
            >
                {/* Encabezado */}
                <header className="text-center space-y-2">
                    <div className="flex justify-center text-primary text-5xl">
                        <FaUserCircle />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Iniciar Sesión</h2>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Ingresa tus credenciales para acceder a tu cuenta.
                    </p>
                </header>

                {/* Email */}
                <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-1 text-zinc-600 dark:text-zinc-300">
                        Correo electrónico
                    </label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                            <FaUserCircle />
                        </span>
                        <input
                            id="email"
                            type="email"
                            {...register("email")}
                            className={`w-full p-3 pl-10 border-2 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition ${errors.email ? "border-red-500" : "border-gray-200 dark:border-zinc-700"
                                }`}
                            placeholder="ejemplo@correo.com"
                            disabled={isLoading} // ✅ Deshabilitar durante carga
                        />
                    </div>
                    {errors.email && (
                        <p className="text-red-600 text-sm mt-1 font-medium">{errors.email.message}</p>
                    )}
                </div>

                {/* Password */}
                <div>
                    <label htmlFor="password" className="block text-sm font-semibold mb-1 text-zinc-600 dark:text-zinc-300">
                        Contraseña
                    </label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400">
                            <FaLock />
                        </span>

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            {...register("password")}
                            className={`w-full p-3 pl-10 pr-10 border-2 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition ${errors.password ? "border-red-500" : "border-gray-200 dark:border-zinc-700"
                                }`}
                            placeholder="********"
                            disabled={isLoading} // ✅ Deshabilitar durante carga
                        />

                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            disabled={isLoading} // ✅ Deshabilitar durante carga
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-primary transition disabled:opacity-50"
                            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="text-red-600 text-sm mt-1 font-medium">{errors.password.message}</p>
                    )}
                </div>

                {/* Botón de Submit */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold p-3 rounded-xl shadow-lg hover:bg-primary-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {isLoading ? ( // ✅ CORRECCIÓN: Usar isLoading en lugar de isPending
                        <>
                            <FaSpinner className="animate-spin" />
                            <span>Ingresando...</span>
                        </>
                    ) : (
                        <>
                            <FaSignInAlt />
                            <span>Iniciar Sesión</span>
                        </>
                    )}
                </button>

                {/* Enlace */}
                <div className="text-center pt-2">
                    <a
                        href="#"
                        className="text-sm text-primary hover:text-primary-700 transition"
                    >
                        ¿Olvidaste tu contraseña?
                    </a>
                </div>
            </form>
        </div>
    );
}