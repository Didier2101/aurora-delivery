// middleware.ts (en la raíz de tu proyecto, al mismo nivel que package.json)
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    const response = NextResponse.next({
        request,
    })

    // Crear cliente Supabase para el middleware
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        // Actualizar cookies en la request
                        request.cookies.set(name, value)
                        // Actualizar cookies en la response
                        response.cookies.set(name, value, options)
                    })
                },
            },
        }
    )

    // Refrescar la sesión del usuario
    const { data: { user }, error } = await supabase.auth.getUser()

    console.log('🔐 [MIDDLEWARE] Verificación de autenticación:', {
        path: request.nextUrl.pathname,
        tieneUsuario: !!user,
        userId: user?.id,
        error: error?.message
    })

    // Proteger rutas de dueño
    if (request.nextUrl.pathname.startsWith('/dueno')) {
        if (!user) {
            console.log('🚫 [MIDDLEWARE] Redirigiendo a login desde:', request.nextUrl.pathname)
            const loginUrl = new URL('/login', request.url)
            // Agregar parámetro de redirección
            loginUrl.searchParams.set('redirectTo', request.nextUrl.pathname)
            return NextResponse.redirect(loginUrl)
        }
    }

    // Proteger rutas de API si es necesario
    if (request.nextUrl.pathname.startsWith('/api/private')) {
        if (!user) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }
    }

    return response
}

export const config = {
    matcher: [
        '/dueno/:path*',
        '/api/private/:path*'
    ]
}