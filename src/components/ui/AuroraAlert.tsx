"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAuroraAlert } from "@/src/store/useAuroraAlert";
import { X } from "lucide-react";

export default function AuroraAlert() {
    const { message, type, isVisible, clearAlert } = useAuroraAlert();

    if (!message) return null;

    const colors = {
        success: "bg-green-500",
        error: "bg-red-500",
        info: "bg-blue-500",
    }[type];

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.3 }}
                    className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between w-[350px]  ${colors}`}
                >
                    <span>{message}</span>
                    <button
                        onClick={clearAlert}
                        className="ml-3 text-white hover:text-gray-200"
                    >
                        <X size={18} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}