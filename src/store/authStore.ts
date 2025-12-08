// src/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Rol } from '@/src/constants/roles';

interface User {
    id: string;
    email: string;
    nombre: string;
    tipo: Rol; // ✅ Usamos el tipo Rol de las constantes
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    setUser: (user: User) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            setUser: (user) => set({
                user,
                isAuthenticated: true
            }),
            logout: () => set({
                user: null,
                isAuthenticated: false
            }),
        }),
        {
            name: 'auth-storage',
        }
    )
);