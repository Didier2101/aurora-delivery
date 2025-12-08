// components/layout/CollapsibleSidebar.tsx
"use client";

import { useState, ReactNode } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

interface CollapsibleSidebarProps {
    children: ReactNode;
    header?: ReactNode;
    footer?: ReactNode;
    defaultCollapsed?: boolean;
    isCollapsed?: boolean;
    onToggle?: (collapsed: boolean) => void;
}

export function CollapsibleSidebar({
    children,
    header,
    footer,
    defaultCollapsed = false,
    isCollapsed: controlledCollapsed,
    onToggle,
}: CollapsibleSidebarProps) {
    const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);

    // Usar estado controlado si se proporciona, sino usar estado interno
    const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;

    const toggleSidebar = () => {
        const newState = !isCollapsed;
        if (onToggle) {
            onToggle(newState);
        } else {
            setInternalCollapsed(newState);
        }
    };

    return (
        <aside
            className={`
        flex flex-col bg-white shadow-xl border-r border-gray-200
        transition-all duration-300 ease-in-out
        ${isCollapsed ? "w-20" : "w-80"}
      `}
        >
            {/* Toggle Button */}
            <div className="flex items-center justify-between p-4 ">
                {!isCollapsed && header}
                <button
                    onClick={toggleSidebar}
                    className={`
            p-2 rounded-lg transition-all duration-200
            hover:bg-orange-50 text-gray-600 hover:text-orange-500
            ${isCollapsed ? "mx-auto" : "ml-auto"}
          `}
                    aria-label={isCollapsed ? "Abrir menú" : "Cerrar menú"}
                >
                    {isCollapsed ? (
                        <FaBars className="text-xl" />
                    ) : (
                        <FaTimes className="text-xl" />
                    )}
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                {children}
            </div>

            {/* Footer */}
            {footer && (
                <div className="border-t border-gray-200">
                    {footer}
                </div>
            )}
        </aside>
    );
}