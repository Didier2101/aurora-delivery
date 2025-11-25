// app/api/geocode/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('query');

    if (!query) {
        return NextResponse.json({ error: 'Query requerido' }, { status: 400 });
    }

    try {
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(query)}&key=${process.env.GOOGLE_MAPS_API_KEY}&components=country:co`
        );

        const data = await response.json();
        return NextResponse.json(data);
    } catch (_error) {
        console.error('Geocode error:', _error);
        return NextResponse.json({ error: 'Error al buscar' }, { status: 500 });
    }
}