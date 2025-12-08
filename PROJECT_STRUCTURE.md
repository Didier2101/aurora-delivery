# Estructura del Proyecto

Generado el: 8/12/2025, 1:45:49 p. m.

```
aurora-delivery/
├── 📁 app
│   ├── 📁 (auth)
│   │   └── 📁 login
│   │       └── 📄 page.tsx
│   ├── 📁 (private)
│   │   └── 📁 dueno
│   │       ├── 📁 personal
│   │       │   ├── 📁 [id]
│   │       │   │   └── 📄 page.tsx
│   │       │   ├── 📁 crear
│   │       │   │   └── 📄 page.tsx
│   │       │   └── 📄 page.tsx
│   │       ├── 📁 restaurantes
│   │       │   ├── 📁 [slug]
│   │       │   │   └── 📁 dashboard
│   │       │   │       └── 📄 page.tsx
│   │       │   ├── 📁 nuevo
│   │       │   │   └── 📄 page.tsx
│   │       │   └── 📄 page.tsx
│   │       ├── 📄 layout.tsx
│   │       ├── 📄 loading.tsx
│   │       └── 📄 page.tsx
│   ├── 📄 globals.css
│   ├── 📄 layout.tsx
│   └── 📄 page.tsx
├── 📁 lib
│   └── 📄 utils.ts
├── 📁 scripts
│   └── 📄 generate-structure.ts
├── 📁 src
│   ├── 📁 actions
│   │   ├── 📁 auth
│   │   │   ├── 📄 loginAction.ts
│   │   │   └── 📄 logoutAction.ts
│   │   └── 📁 dueno
│   │       ├── 📁 personal
│   │       │   ├── 📄 crearPersonalAction.ts
│   │       │   ├── 📄 obtenerPersonalAction.ts
│   │       │   └── 📄 obtenerRestaurantesParaAsignacion.ts
│   │       └── 📁 restaurantes
│   │           ├── 📄 crearRestauranteAction.ts
│   │           ├── 📄 obtenerRestaurantePorSlugAction.ts
│   │           └── 📄 obtenerRestaurantesAction.ts
│   ├── 📁 components
│   │   ├── 📁 auth
│   │   │   ├── 📄 LoginForm.tsx
│   │   │   └── 📄 LogoutButton.tsx
│   │   ├── 📁 dueno
│   │   │   ├── 📁 personal
│   │   │   │   ├── 📄 CrearPersonal.tsx
│   │   │   │   ├── 📄 ListaPersonal.tsx
│   │   │   │   └── 📄 PersonalCard.tsx
│   │   │   ├── 📁 restaurantes
│   │   │   │   ├── 📄 CrearRestaurante.tsx
│   │   │   │   ├── 📄 MisRestaurantes.tsx
│   │   │   │   ├── 📄 RestauranteCard.tsx
│   │   │   │   └── 📄 RestauranteDetalle.tsx
│   │   │   └── 📄 OwnerLayout.tsx
│   │   ├── 📁 google
│   │   │   └── 📄 GooglePlacesAutocomplete.tsx
│   │   ├── 📁 layout
│   │   │   ├── 📄 CollapsibleSidebar.tsx
│   │   │   ├── 📄 Header.tsx
│   │   │   └── 📄 UserProfile.tsx
│   │   └── 📁 ui
│   │       ├── 📄 LoadingOverlay.tsx
│   │       └── 📄 LoadingSpinner.tsx
│   ├── 📁 config
│   │   └── 📄 navigation.ts
│   ├── 📁 constants
│   │   ├── 📄 config.ts
│   │   ├── 📄 roles.ts
│   │   └── 📄 rutas.ts
│   ├── 📁 hooks
│   │   ├── 📁 auth
│   │   │   ├── 📄 useLogin.ts
│   │   │   └── 📄 useLogout.ts
│   │   ├── 📁 dueno
│   │   │   ├── 📁 personal
│   │   │   │   ├── 📄 useCrearPersonal.ts
│   │   │   │   ├── 📄 useObtenerPersonal.ts
│   │   │   │   └── 📄 useRestaurantesParaAsignacion.ts
│   │   │   └── 📁 restaurantes
│   │   │       ├── 📄 useCreateRestaurante.ts
│   │   │       ├── 📄 useMisRestaurantes.ts
│   │   │       └── 📄 useRestaurantePorSlug.ts
│   │   └── 📁 productos
│   │       ├── 📁 categorias
│   │       │   ├── 📄 obtenerCategoriasAction.ts
│   │       │   ├── 📄 useCategoriasRestaurante.ts
│   │       │   └── 📄 useCrearCategoria.ts
│   │       ├── 📁 ingredientes
│   │       │   ├── 📄 useCrearIngrediente.ts
│   │       │   └── 📄 useIngredientes.ts
│   │       ├── 📁 opciones
│   │       │   └── 📄 useOpcionesGrupos.ts
│   │       ├── 📄 useCrearProducto.ts
│   │       └── 📄 useProductos.ts
│   ├── 📁 lib
│   │   ├── 📁 supabase
│   │   │   ├── 📄 admin.ts
│   │   │   ├── 📄 client.ts
│   │   │   └── 📄 server.ts
│   │   └── 📁 utils
│   │       └── 📄 index.ts
│   ├── 📁 providers
│   │   ├── 📄 GoogleMapsProvider.tsx
│   │   └── 📄 ThemeProvider.tsx
│   ├── 📁 schemas
│   │   ├── 📁 auth
│   │   │   └── 📄 loginSchema.ts
│   │   ├── 📁 personal
│   │   │   ├── 📄 crearPersonalSchema.ts
│   │   │   └── 📄 obtenerPersonalSchema.ts
│   │   └── 📁 restaurantes
│   │       └── 📄 crearRestauranteSchema.ts
│   ├── 📁 store
│   │   └── 📄 authStore.ts
│   ├── 📁 types
│   │   ├── 📄 auth.ts
│   │   ├── 📄 personal.ts
│   │   ├── 📄 restaurante-por-slug.ts
│   │   └── 📄 restaurantes.ts
│   └── 📁 utils
│       ├── 📄 imageUtils.ts
│       ├── 📄 locationUtils.ts
│       ├── 📄 slugUtils.ts
│       └── 📄 supabaseStorage.ts
├── 📄 .gitignore
├── 📄 PROJECT_STRUCTURE.md
├── 📄 README.md
├── 📄 ReadmeScript.md
├── 📄 components.json
├── 📄 database.sql
├── 📄 eslint.config.mjs
├── 📄 middleware.ts
├── 📄 next-env.d.ts
├── 📄 next.config.ts
├── 📄 package.json
├── 📄 postcss.config.mjs
└── 📄 tsconfig.json

```

## Descripción de Directorios Principales

### `/app`
Directorio principal de Next.js 15 App Router. Contiene todas las rutas y layouts de la aplicación.

### `/components`
Componentes React reutilizables organizados por funcionalidad.

### `/lib`
Utilidades, helpers, y configuraciones (Supabase client, etc.).

### `/types`
Definiciones de tipos TypeScript para la aplicación.

### `/hooks`
Custom hooks de React.

### `/utils`
Funciones de utilidad y helpers.

### `/public`
Archivos estáticos (imágenes, fonts, etc.).

### `/styles`
Archivos de estilos globales (si los hay).
