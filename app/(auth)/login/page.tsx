"use client";

import LoginForm from "@/src/components/auth/LoginForm";

export default function LoginPage() {
    return (
        <div className="fixed inset-0 flex overflow-hidden bg-background text-foreground">
            {/* Sección formulario */}
            <div className="w-full md:w-1/2 flex flex-col overflow-y-auto">
                {/* Contenido centrado */}
                <div className="flex-1 flex items-center justify-center px-6 sm:px-8 pb-8">
                    <LoginForm />
                </div>
            </div>

            {/* Sección mensaje (solo desktop) - CORREGIDO */}
            <div className="hidden md:flex w-1/2 bg-linear-to-br from-primary to-primary-700 text-white flex-col items-center justify-center p-10 text-center">
                <h2 className="text-4xl font-extrabold mb-4 drop-shadow-md">
                    ¡Bienvenido a <span className="text-yellow-300">Aurora Delivery</span>!
                </h2>
                <p className="text-lg max-w-md opacity-90 leading-relaxed">
                    Gestiona tus pedidos, controla tus ventas y mejora la experiencia de tus clientes en un solo lugar.
                </p>
            </div>
        </div>
    );
}