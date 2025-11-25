// src/components/ui/dashboard/MetricCard.tsx
import { ReactNode } from 'react';

interface MetricCardProps {
    titulo: string;
    valor: string | number;
    icono: ReactNode;
    color: 'blue' | 'green' | 'purple' | 'orange' | 'yellow' | 'indigo' | 'red'; // Agregar 'red'
    tendencia?: {
        valor: number;
        esPositivo: boolean;
    };
}

const colores = {
    blue: { bg: 'bg-blue-100 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400' },
    green: { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-600 dark:text-green-400' },
    purple: { bg: 'bg-purple-100 dark:bg-purple-900/20', text: 'text-purple-600 dark:text-purple-400' },
    orange: { bg: 'bg-orange-100 dark:bg-orange-900/20', text: 'text-orange-600 dark:text-orange-400' },
    yellow: { bg: 'bg-yellow-100 dark:bg-yellow-900/20', text: 'text-yellow-600 dark:text-yellow-400' },
    indigo: { bg: 'bg-indigo-100 dark:bg-indigo-900/20', text: 'text-indigo-600 dark:text-indigo-400' },
    red: { bg: 'bg-red-100 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400' } // Agregar red
};

export default function MetricCard({ titulo, valor, icono, color, tendencia }: MetricCardProps) {
    const colorConfig = colores[color];

    return (
        <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-zinc-700">
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${colorConfig.bg}`}>
                    <div className={colorConfig.text}>
                        {icono}
                    </div>
                </div>
                <div className="flex-1">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {valor}
                    </p>
                    <div className="flex items-center gap-2">
                        <p className="text-sm text-gray-600 dark:text-gray-400">{titulo}</p>
                        {tendencia && (
                            <span className={`text-xs font-medium ${tendencia.esPositivo ? 'text-green-600' : 'text-red-600'}`}>
                                {tendencia.esPositivo ? '↑' : '↓'} {Math.abs(tendencia.valor)}%
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}