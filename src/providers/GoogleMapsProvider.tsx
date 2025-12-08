// app/GoogleMapsProvider.tsx
'use client'; // ¡IMPORTANTE! Esto hace que sea un componente cliente

import { APIProvider } from '@vis.gl/react-google-maps';

interface GoogleMapsProviderProps {
    children: React.ReactNode;
}

export default function GoogleMapsProvider({ children }: GoogleMapsProviderProps) {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
        console.error('❌ No hay API Key de Google Maps');
        return <>{children}</>; // Renderiza los hijos sin el provider
    }

    return (
        <APIProvider
            apiKey={apiKey}
            onLoad={() => console.log('✅ Google Maps API cargada correctamente')}
            language="es"
            region="CO"
        >
            {children}
        </APIProvider>
    );
}