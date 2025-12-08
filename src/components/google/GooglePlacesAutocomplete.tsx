"use client";

import { useState, useEffect, useRef } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';

interface GooglePlacesAutocompleteProps {
    onPlaceSelect: (place: google.maps.places.PlaceResult) => void;
    value?: string;
    onChange?: (value: string) => void;
    error?: string;
    disabled?: boolean;
}

export function GooglePlacesAutocomplete({
    onPlaceSelect,
    value,
    onChange,
    error,
    disabled
}: GooglePlacesAutocompleteProps) {
    const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const places = useMapsLibrary('places');

    useEffect(() => {
        if (!places || !inputRef.current) return;

        const autocompleteInstance = new places.Autocomplete(inputRef.current, {
            fields: ['geometry', 'name', 'formatted_address', 'address_components'],
            types: ['address'],
            componentRestrictions: { country: 'co' } // Restringir a Colombia
        });

        setAutocomplete(autocompleteInstance);

        // Limpieza de listeners
        return () => {
            if (autocompleteInstance) {
                google.maps.event.clearInstanceListeners(autocompleteInstance);
            }
        };
    }, [places]);

    useEffect(() => {
        if (!autocomplete) return;

        const listener = google.maps.event.addListener(autocomplete, 'place_changed', () => {
            setIsLoading(true);
            const place = autocomplete.getPlace();

            if (place.geometry && place.formatted_address) {
                onPlaceSelect(place);
            }

            setIsLoading(false);
        });

        return () => {
            google.maps.event.removeListener(listener);
        };
    }, [autocomplete, onPlaceSelect]);

    return (
        <div className="space-y-2 w-full">


            <div className="relative">
                {/* Ícono de Marcador (SVG Nativo) */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 384 512"
                        fill="currentColor"
                        className="h-4 w-4"
                    >
                        <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
                    </svg>
                </div>

                {/* Input Nativo */}
                <input
                    ref={inputRef}
                    id="direccion-input"
                    type="text"
                    placeholder="Calle 123 #45-67, Ciudad, País"
                    className={`
                        flex h-12 w-full rounded-md border border-gray-300 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors 
                        file:border-0 file:bg-transparent file:text-sm file:font-medium 
                        placeholder:text-gray-400 
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 
                        disabled:cursor-not-allowed disabled:opacity-50
                        pl-10
                        dark:border-gray-800 dark:placeholder:text-gray-400 dark:focus-visible:ring-gray-300
                    `}
                    value={value}
                    onChange={(e) => onChange?.(e.target.value)}
                    disabled={disabled || isLoading}
                />

                {/* Spinner de Carga (SVG Nativo con animación CSS) */}
                {isLoading && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <svg
                            className="animate-spin h-4 w-4 text-gray-500"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    </div>
                )}
            </div>

            {/* Mensaje de Error Nativo */}
            {error && (
                <p className="text-sm font-medium text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}