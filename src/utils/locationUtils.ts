// src/lib/utils/locationUtils.ts

export interface LocationCoordinates {
    lat: number;
    lng: number;
    address?: string;
}

export interface LocationSuggestions {
    description: string;
    place_id: string;
    structured_formatting: {
        main_text: string;
        secondary_text: string;
    };
}

interface GoogleGeocodingResponse {
    status: string;
    results: Array<{
        geometry: {
            location: {
                lat: number;
                lng: number;
            };
        };
        formatted_address: string;
    }>;
}

interface GooglePlacesAutocompleteResponse {
    status: string;
    predictions: Array<{
        description: string;
        place_id: string;
        structured_formatting: {
            main_text: string;
            secondary_text: string;
        };
    }>;
}

interface GooglePlaceDetailsResponse {
    status: string;
    result: {
        geometry: {
            location: {
                lat: number;
                lng: number;
            };
        };
        formatted_address: string;
    };
}

/**
 * Obtiene coordenadas desde una dirección usando Google Maps Geocoding API
 */
export async function getCoordinatesFromAddress(
    address: string,
    apiKey: string
): Promise<LocationCoordinates> {
    try {
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}&language=es&region=co`
        );

        if (!response.ok) {
            throw new Error('Error en la respuesta de Google Maps API');
        }

        const data: GoogleGeocodingResponse = await response.json();

        if (data.status !== 'OK' || !data.results?.[0]) {
            throw new Error('No se pudo encontrar la dirección');
        }

        const result = data.results[0];
        const location = result.geometry.location;

        return {
            lat: location.lat,
            lng: location.lng,
            address: result.formatted_address
        };
    } catch (error) {
        console.error('Error en getCoordinatesFromAddress:', error);
        throw new Error('No se pudo obtener la ubicación de la dirección');
    }
}

/**
 * Obtiene sugerencias de direcciones para autocomplete
 */
export async function getAddressSuggestions(
    input: string,
    apiKey: string,
    sessionToken?: string
): Promise<LocationSuggestions[]> {
    try {
        const params = new URLSearchParams({
            input,
            key: apiKey,
            language: 'es',
            region: 'co',
            components: 'country:co'
        });

        if (sessionToken) {
            params.append('sessiontoken', sessionToken);
        }

        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/autocomplete/json?${params}`
        );

        if (!response.ok) {
            throw new Error('Error en la respuesta de Google Places API');
        }

        const data: GooglePlacesAutocompleteResponse = await response.json();

        if (data.status !== 'OK') {
            return [];
        }

        return data.predictions.map((prediction) => ({
            description: prediction.description,
            place_id: prediction.place_id,
            structured_formatting: prediction.structured_formatting
        }));
    } catch (error) {
        console.error('Error en getAddressSuggestions:', error);
        return [];
    }
}

/**
 * Obtiene detalles completos de un lugar por su place_id
 */
export async function getPlaceDetails(
    placeId: string,
    apiKey: string,
    sessionToken?: string
): Promise<LocationCoordinates> {
    try {
        const params = new URLSearchParams({
            place_id: placeId,
            key: apiKey,
            language: 'es',
            fields: 'geometry,formatted_address'
        });

        if (sessionToken) {
            params.append('sessiontoken', sessionToken);
        }

        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/details/json?${params}`
        );

        if (!response.ok) {
            throw new Error('Error en la respuesta de Google Places Details API');
        }

        const data: GooglePlaceDetailsResponse = await response.json();

        if (data.status !== 'OK' || !data.result) {
            throw new Error('No se pudieron obtener los detalles del lugar');
        }

        const result = data.result;

        return {
            lat: result.geometry.location.lat,
            lng: result.geometry.location.lng,
            address: result.formatted_address
        };
    } catch (error) {
        console.error('Error en getPlaceDetails:', error);
        throw new Error('No se pudieron obtener los detalles de la ubicación');
    }
}

// ... resto de las funciones se mantienen igual