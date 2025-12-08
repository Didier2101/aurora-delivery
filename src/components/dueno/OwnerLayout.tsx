// app/dueno/layout.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    FaStore,
    FaChevronDown,
    FaChevronRight,
} from "react-icons/fa";
import { CollapsibleSidebar } from "../layout/CollapsibleSidebar";
import { UserProfile } from "../layout/UserProfile";
import { LogoutButton } from "../auth/LogoutButton";
import { ownerNavigation } from "@/src/config/navigation";


export default function OwnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'restaurantes']);
    const pathname = usePathname();

    const toggleSection = (section: string) => {
        setExpandedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const isActive = (path: string) => pathname === path;

    const isActiveParent = (children: { href: string }[]) => {
        return children.some(child => pathname.startsWith(child.href));
    };

    return (
        <div className="flex h-screen bg-gray-50 text-gray-900">
            <CollapsibleSidebar
                isCollapsed={isCollapsed}
                onToggle={setIsCollapsed}
                header={
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                            <FaStore className="text-white text-xl" />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-gray-900">Aurora Delivery</h1>
                            <p className="text-sm text-gray-600">Panel del Dueño</p>
                        </div>
                    </div>
                }
                footer={
                    <>
                        {/* User Profile */}
                        <div className="p-4">
                            <UserProfile isCollapsed={isCollapsed} />
                        </div>

                        {/* Logout Button */}
                        {!isCollapsed && (
                            <div className="px-4 pb-4">
                                <LogoutButton />
                            </div>
                        )}

                        {/* Footer Info */}
                        <div className="p-4 border-t border-gray-200">
                            {isCollapsed ? (
                                <div className="flex justify-center">
                                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                                        <span className="text-xs font-bold text-orange-600">AD</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center text-sm text-gray-600">
                                    <p>© 2024 Aurora Delivery</p>
                                    <p className="text-xs text-gray-500 mt-1">v2.1.0</p>
                                </div>
                            )}
                        </div>
                    </>
                }
            >
                {/* Navigation */}
                <nav className="py-4">
                    <div className={`space-y-1 ${isCollapsed ? "px-2" : "px-4"}`}>
                        {ownerNavigation.map((item) => (
                            <div key={item.id}>
                                {item.href ? (
                                    <Link
                                        href={item.href}
                                        className={`
                                            flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group
                                            ${isActive(item.href)
                                                ? 'bg-orange-50 text-orange-600'
                                                : 'text-gray-600 hover:bg-gray-100'
                                            }
                                            ${isCollapsed ? "justify-center" : ""}
                                        `}
                                        title={isCollapsed ? item.name : undefined}
                                    >
                                        <item.icon
                                            className={`
                                                text-lg shrink-0
                                                ${isActive(item.href)
                                                    ? 'text-orange-500'
                                                    : 'text-gray-400 group-hover:text-orange-500'
                                                }
                                            `}
                                        />
                                        {!isCollapsed && (
                                            <div className="flex-1 min-w-0">
                                                <span className="font-semibold block text-gray-900">
                                                    {item.name}
                                                </span>
                                                <span className="text-xs text-gray-500 block mt-1">
                                                    {item.description}
                                                </span>
                                            </div>
                                        )}
                                    </Link>
                                ) : (
                                    <div>
                                        <button
                                            onClick={() => !isCollapsed && toggleSection(item.id)}
                                            className={`
                                                flex items-center justify-between w-full p-3 rounded-xl 
                                                transition-all duration-200 group
                                                ${expandedSections.includes(item.id) || isActiveParent(item.children || [])
                                                    ? 'bg-orange-50 text-orange-600'
                                                    : 'text-gray-600 hover:bg-gray-100'
                                                }
                                                ${isCollapsed ? "justify-center" : ""}
                                            `}
                                            title={isCollapsed ? item.name : undefined}
                                        >
                                            <div className={`flex items-center gap-3 ${isCollapsed ? "" : "flex-1 min-w-0"}`}>
                                                <item.icon
                                                    className={`
                                                        text-lg shrink-0
                                                        ${expandedSections.includes(item.id) || isActiveParent(item.children || [])
                                                            ? 'text-orange-500'
                                                            : 'text-gray-400 group-hover:text-orange-500'
                                                        }
                                                    `}
                                                />
                                                {!isCollapsed && (
                                                    <div className="text-left flex-1 min-w-0">
                                                        <span className="font-semibold block text-gray-900">
                                                            {item.name}
                                                        </span>
                                                        <span className="text-xs text-gray-500 block mt-1">
                                                            {item.children?.length} secciones
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            {!isCollapsed && (
                                                expandedSections.includes(item.id) ? (
                                                    <FaChevronDown className="text-sm text-orange-500 shrink-0" />
                                                ) : (
                                                    <FaChevronRight className="text-sm text-gray-400 group-hover:text-orange-500 shrink-0" />
                                                )
                                            )}
                                        </button>

                                        {!isCollapsed && expandedSections.includes(item.id) && item.children && (
                                            <div className="ml-4 mt-1 space-y-1 border-l-2 border-orange-200 pl-4">
                                                {item.children.map((child, index) => (
                                                    <Link
                                                        key={index}
                                                        href={child.href}
                                                        className={`
                                                            block p-3 rounded-lg transition-all duration-200 group
                                                            ${isActive(child.href)
                                                                ? 'bg-orange-100 text-orange-600'
                                                                : 'text-gray-600 hover:bg-gray-100'
                                                            }
                                                        `}
                                                    >
                                                        <div className="font-semibold text-sm text-gray-900">
                                                            {child.name}
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-1">
                                                            {child.description}
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </nav>
            </CollapsibleSidebar>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}