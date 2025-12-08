// middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    const response = NextResponse.next({
        request: {
            headers: request.headers,
        },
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
                        request.cookies.set(name, value)
                        response.cookies.set(name, value, options)
                    })
                },
            },
        }
    )

    // Refrescar la sesión del usuario
    const { data: { user } } = await supabase.auth.getUser()

    const path = request.nextUrl.pathname;

    console.log('🔐 [MIDDLEWARE] Verificación:', {
        path,
        tieneUsuario: !!user,
        userId: user?.id,
        email: user?.email,
    })

    // Mapeo de roles a rutas (ACTUALIZADO con todos los roles)
    const rolToPath: Record<string, string> = {
        'dueno': '/dueno',
        'administrador': '/administrador',
        'mesero': '/mesero',
        'repartidor': '/repartidor',
        'cocinero': '/cocinero',
        'cajero': '/cajero',
        'cliente': '/cliente'
    };

    // Rutas protegidas que requieren autenticación (ACTUALIZADO)
    const rutasProtegidas = ['/administrador', '/dueno', '/mesero', '/repartidor', '/cocinero', '/cajero'];
    const requiereAuth = rutasProtegidas.some(ruta => path.startsWith(ruta));

    if (requiereAuth && !user) {
        console.log('🚫 [MIDDLEWARE] Sin autenticación, redirigiendo a login desde:', path)
        const loginUrl = new URL('/login', request.url)
        loginUrl.searchParams.set('redirectTo', path)
        return NextResponse.redirect(loginUrl)
    }

    // Si tiene autenticación en rutas protegidas, verificar rol
    if (requiereAuth && user) {
        console.log('✅ [MIDDLEWARE] Usuario autenticado, verificando rol...')

        // 🔥 CAMBIO PRINCIPAL: Obtener el rol desde perfiles_usuario
        const { data: perfilUsuario } = await supabase
            .from('perfiles_usuario')
            .select('tipo')
            .eq('id', user.id)
            .single();

        if (!perfilUsuario) {
            console.log('❌ [MIDDLEWARE] Usuario sin perfil en perfiles_usuario')
            return NextResponse.redirect(new URL('/login?error=sin-perfil', request.url))
        }

        const rol = perfilUsuario.tipo;
        const rutaDelRol = rolToPath[rol] || '/dashboard';

        console.log('👤 [MIDDLEWARE] Rol:', rol, '| Ruta del rol:', rutaDelRol, '| Ruta actual:', path)

        // Verificar que el usuario esté en su ruta correcta
        if (!path.startsWith(rutaDelRol)) {
            console.log('🔄 [MIDDLEWARE] Redirigiendo de', path, 'a', rutaDelRol)
            return NextResponse.redirect(new URL(rutaDelRol, request.url))
        }

        console.log('✅ [MIDDLEWARE] Acceso permitido a:', path)
    }

    // Si está en /login y ya está autenticado, redirigir según rol
    if (path === '/login' && user) {
        console.log('🔄 [MIDDLEWARE] Usuario autenticado en /login, obteniendo rol...')

        // 🔥 CAMBIO PRINCIPAL: Obtener rol desde perfiles_usuario
        const { data: perfilUsuario } = await supabase
            .from('perfiles_usuario')
            .select('tipo')
            .eq('id', user.id)
            .single();

        if (perfilUsuario) {
            const destino = rolToPath[perfilUsuario.tipo] || '/dashboard';
            console.log('🔄 [MIDDLEWARE] Redirigiendo a:', destino)
            return NextResponse.redirect(new URL(destino, request.url))
        }
    }

    return response
}

export const config = {
    matcher: [
        /*
         * Coincide con todas las rutas excepto archivos estáticos
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ]
}