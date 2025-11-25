// src/store/useAuroraAlert.ts
import { create } from "zustand";

type AlertType = "success" | "error" | "info";

interface AuroraAlertState {
    message: string | null;
    type: AlertType;
    isVisible: boolean;
    showAlert: (type: AlertType, message: string) => void;
    clearAlert: () => void;
}

export const useAuroraAlert = create<AuroraAlertState>((set) => ({
    message: null,
    type: "info",
    isVisible: false,
    showAlert: (type, message) => {
        set({ message, type, isVisible: true });
        setTimeout(() => set({ isVisible: false }), 3000); // se oculta luego de 3s
    },
    clearAlert: () => set({ isVisible: false }),
}));
