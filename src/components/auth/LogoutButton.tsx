// src/components/Auth/LogoutButton.tsx
'use client';

import { useLogout } from '@/src/hooks/auth/useLogout';
import { FaSignOutAlt } from 'react-icons/fa';

interface LogoutButtonProps {
    collapsed?: boolean;
}

export function LogoutButton({ collapsed = false }: LogoutButtonProps) {
    const { logout, isLoading } = useLogout();

    if (collapsed) {
        return (
            <button
                onClick={logout}
                disabled={isLoading}
                className="flex items-center justify-center p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed w-12 h-12"
                title="Cerrar Sesión"
            >
                <FaSignOutAlt className="text-sm" />
            </button>
        );
    }

    return (
        <button
            onClick={logout}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed w-full"
        >
            <FaSignOutAlt className="text-sm" />
            {isLoading ? 'Cerrando...' : 'Cerrar Sesión'}
        </button>
    );
}