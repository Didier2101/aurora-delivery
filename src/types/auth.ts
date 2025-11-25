// src/types/auth.ts
export interface LoginData {
    email: string;
    password: string;
}

export interface UserSession {
    id: string;
    email: string;
    rol: "dueno" | "admin" | "repartidor";
}
