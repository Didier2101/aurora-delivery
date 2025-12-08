import { FaArrowLeft } from 'react-icons/fa';

interface HeaderProps {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    onBack?: () => void;
    actions?: React.ReactNode; // Nueva prop para acciones adicionales
}

export function Header({
    icon,
    title,
    subtitle,
    onBack,
    actions, // Recibe componentes adicionales
}: HeaderProps) {
    return (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {onBack && (
                            <button
                                type="button"
                                onClick={onBack}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <FaArrowLeft className="text-gray-600" />
                            </button>
                        )}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                                {icon}
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                                <p className="text-sm text-gray-500">{subtitle}</p>
                            </div>
                        </div>
                    </div>

                    {/* Renderiza las acciones si existen */}
                    {actions && (
                        <div className="flex items-center gap-3">
                            {actions}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}