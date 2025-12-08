// components/layout/UserProfile.tsx
"use client";

import { FaUser, FaChevronDown } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/src/store/authStore";
import { getRoleLabel, getInitials, type Rol } from "@/src/constants/roles";

interface UserProfileProps {
    isCollapsed?: boolean;
    showDropdown?: boolean;
}

export function UserProfile({ isCollapsed = false, showDropdown = true }: UserProfileProps) {
    const { user } = useAuthStore();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Cerrar dropdown al hacer click fuera
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    if (!user) {
        return null;
    }

    if (isCollapsed) {
        return (
            <div className="flex justify-center">
                <div
                    className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-orange-600 transition-colors"
                    title={`${user.nombre} - ${getRoleLabel(user.tipo as Rol)}`}
                >
                    <span className="text-sm font-bold text-white">
                        {getInitials(user.nombre)}
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => showDropdown && setIsOpen(!isOpen)}
                className={`
                    w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200
                    ${showDropdown ? 'hover:bg-gray-100 cursor-pointer' : 'cursor-default'}
                `}
            >
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shrink-0 shadow-lg">
                    <span className="text-sm font-bold text-white">
                        {getInitials(user.nombre)}
                    </span>
                </div>
                <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                        {user.nombre}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                        {getRoleLabel(user.tipo as Rol)}
                    </p>
                </div>
                {showDropdown && (
                    <FaChevronDown
                        className={`text-gray-400 text-sm shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                            }`}
                    />
                )}
            </button>

            {/* Dropdown Menu */}
            {showDropdown && isOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-xs font-semibold text-gray-900">{user.nombre}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                        <p className="text-xs text-orange-500 font-medium">
                            {getRoleLabel(user.tipo as Rol)}
                        </p>
                    </div>
                    <button
                        onClick={() => {
                            // TODO: Navegar a perfil
                            setIsOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                    >
                        <FaUser className="text-gray-400" />
                        Ver Perfil
                    </button>
                </div>
            )}
        </div>
    );
}

// ============================================
// Versión Simple (Sin Dropdown)
// ============================================
export function UserProfileSimple({ isCollapsed = false }: { isCollapsed?: boolean }) {
    return <UserProfile isCollapsed={isCollapsed} showDropdown={false} />;
}