// src/components/ui/Loading.tsx
interface LoadingProps {
    texto?: string;
    tamaño?: 'sm' | 'md' | 'lg';
}

export default function Loading({ texto = "Cargando...", tamaño = 'md' }: LoadingProps) {
    const tamaños = {
        sm: 'h-4 w-4',
        md: 'h-8 w-8',
        lg: 'h-12 w-12'
    };

    return (
        <div className="flex flex-col items-center justify-center space-y-3">
            <div className={`animate-spin rounded-full border-b-2 border-orange-600 ${tamaños[tamaño]}`}></div>
            {texto && <p className="text-gray-600 dark:text-gray-400 text-sm">{texto}</p>}
        </div>
    );
}