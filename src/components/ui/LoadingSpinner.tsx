// src/components/ui/LoadingSpinner.tsx

'use client';

import { FaSpinner } from 'react-icons/fa';

interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    color?: 'orange' | 'white' | 'gray';
}

/**
 * Spinner pequeño y reutilizable para usar en botones, cards, etc.
 * Uso: <LoadingSpinner size="sm" color="white" />
 */
export function LoadingSpinner({
    size = 'md',
    className = '',
    color = 'orange'
}: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: 'text-sm',
        md: 'text-lg',
        lg: 'text-2xl'
    };

    const colorClasses = {
        orange: 'text-orange-500',
        white: 'text-white',
        gray: 'text-gray-500'
    };

    return (
        <FaSpinner
            className={`animate-spin ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
        />
    );
}