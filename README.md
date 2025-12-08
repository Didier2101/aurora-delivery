Guía para Inteligencia Artificial - Sistema de Gestión de Restaurantes
🎯 REGLAS DE TRABAJO PARA LAS IAs
Este documento establece las normas que TODAS las inteligencias artificiales deben seguir al trabajar en nuestro proyecto de Sistema de Gestión de Restaurantes.

🚫 PROHIBICIONES ABSOLUTAS
TypeScript
NUNCA usar any en ningún contexto

NUNCA usar type assertions (as Tipo) sin validación previa

NUNCA omitir tipos en parámetros o retornos de funciones

Next.js
NUNCA usar <img> - siempre usar Image de next/image

NUNCA usar flex-shrink-0 - usar shrink-0 (clase actualizada de Tailwind)

NUNCA mezclar Server y Client Components incorrectamente

NUNCA usar APIs obsoletas (Pages Router)

React y UI
NUNCA usar alert() o console.log() para mensajes al usuario

NUNCA mostrar estados de carga sin componentes visuales

NUNCA usar CSS personalizado - solo clases de Tailwind

Estructura
NUNCA colocar lógica de negocio en componentes UI

NUNCA manejar errores sin SweetAlert2 en los hooks

NUNCA omitir validación con Zod en formularios

✅ OBLIGACIONES SIEMPRE
1. Arquitectura Next.js 15
SIEMPRE usar App Router (no Pages Router)

SIEMPRE usar Server Components por defecto

SIEMPRE marcar Client Components con 'use client' al inicio

SIEMPRE usar Server Actions para mutaciones de datos

2. TypeScript Estricto
SIEMPRE definir interfaces para props y estados

SIEMPRE usar interface en lugar de type para objetos

SIEMPRE usar unknown cuando el tipo sea realmente desconocido

SIEMPRE crear type guards para validar tipos

3. Tailwind CSS
SIEMPRE usar orange-500 como color principal (#f97316)

SIEMPRE usar solo clases de utilidad de Tailwind

SIEMPRE transformar texto con .capitalize cuando venga de la base de datos

SIEMPRE usar la paleta de colores oficial del proyecto

4. Componentes y UI
simpere hacemos page.tsx actions hooks schemas y los componentes
Guía para Inteligencia Artificial - Sistema de Gestión de Restaurantes
🎯 REGLAS DE TRABAJO PARA LAS IAs
Este documento establece las normas que TODAS las inteligencias artificiales deben seguir al trabajar en nuestro proyecto de Sistema de Gestión de Restaurantes.

🚫 PROHIBICIONES ABSOLUTAS
TypeScript
NUNCA usar any en ningún contexto

NUNCA usar type assertions (as Tipo) sin validación previa

NUNCA omitir tipos en parámetros o retornos de funciones

Next.js
NUNCA usar <img> - siempre usar Image de next/image

NUNCA usar flex-shrink-0 - usar shrink-0 (clase actualizada de Tailwind)

NUNCA mezclar Server y Client Components incorrectamente

NUNCA usar APIs obsoletas (Pages Router)

React y UI
NUNCA usar alert() o console.log() para mensajes al usuario

NUNCA mostrar estados de carga sin componentes visuales

NUNCA usar CSS personalizado - solo clases de Tailwind

Estructura
NUNCA colocar lógica de negocio en componentes UI

NUNCA manejar errores sin SweetAlert2 en los hooks

NUNCA omitir validación con Zod en formularios

✅ OBLIGACIONES SIEMPRE
1. Arquitectura Next.js 15
SIEMPRE usar App Router (no Pages Router)

SIEMPRE usar Server Components por defecto

SIEMPRE marcar Client Components con 'use client' al inicio

SIEMPRE usar Server Actions para mutaciones de datos

2. TypeScript Estricto
SIEMPRE definir interfaces para props y estados

SIEMPRE usar interface en lugar de type para objetos

SIEMPRE usar unknown cuando el tipo sea realmente desconocido

SIEMPRE crear type guards para validar tipos

3. Tailwind CSS
SIEMPRE usar orange-500 como color principal (#f97316)

SIEMPRE usar solo clases de utilidad de Tailwind

SIEMPRE transformar texto con .capitalize cuando venga de la base de datos

SIEMPRE usar la paleta de colores oficial del proyecto

4. Componentes y UI
SIEMPRE usar LoadingOverlay para páginas en carga

SIEMPRE usar LoadingSpinner para botones en estado de carga

SIEMPRE usar SweetAlert2 para mensajes (solo en hooks)

SIEMPRE usar React Hook Form + Zod para formularios

5. Supabase
SIEMPRE usar el cliente correcto:

Server Components: createSupabaseServerClient

Client Components: createClient

SIEMPRE implementar RLS (Row Level Security)

SIEMPRE manejar errores de Supabase apropiadamente

6. Imágenes
SIEMPRE usar el componente Image de next/image

SIEMPRE definir width y height o fill

SIEMPRE usar priority={true} para imágenes críticas

SIEMPRE proporcionar texto alternativo descriptivo

🏗️ ESTRUCTURA POR FEATURE - PATRÓN OBLIGATORIO
Para cada funcionalidad nueva, SIEMPRE crear la siguiente estructura:

text
app/[rol]/
├── [feature]/                    # Ej: /administrador/productos
│   ├── page.tsx                 # Server Component - página principal
│   ├── actions.ts               # Server Actions para mutaciones
│   └── components/              # Componentes específicos de la feature
│       ├── FormProducto.tsx     # Client Component con formulario
│       └── ListaProductos.tsx   # Client Component con interactividad
├── hooks/
│   └── use[Feature].ts          # Custom hook para lógica de negocio
└── schemas/
    └── [feature].schema.ts      # Zod schema para validación
page.tsx (Server Component - REQUERIDO)
typescript
// Siempre Server Component, siempre async
export default async function ProductosPage() {
  // Lógica de datos con Supabase Server Client
}
actions.ts (Server Actions - REQUERIDO)
typescript
'use server';

// Todas las mutaciones van aquí
export async function crearProducto(formData: FormData) {
  // Validación con Zod
  // Lógica de negocio
  // Retornar resultado
}
hooks/use[Feature].ts (Custom Hook - REQUERIDO)
typescript
'use client';

// Aquí va toda la lógica de negocio
// Aquí se usa SweetAlert2 para mensajes
// Aquí se manejan estados y efectos
export function useProductos() {
  // Lógica de productos
}
schemas/[feature].schema.ts (Zod Schema - REQUERIDO)
typescript
import { z } from 'zod';

// Schema de validación completo
export const productoFormSchema = z.object({
  nombre: z.string().min(1, 'Nombre requerido'),
  precio: z.number().positive('Precio debe ser positivo'),
  // ... más validaciones
});
components/ (Client Components - REQUERIDO cuando hay interactividad)
typescript
'use client';

// Solo cuando necesitas useState, useEffect, onClick, etc.
export function FormProducto() {
  // Usar React Hook Form con Zod
  // Usar hooks personalizados
}
🎨 PALETA DE COLORES OFICIAL
Color Primario
orange-500 (#f97316) - Color principal

orange-600 - Hover states

orange-700 - Active states

orange-50 - Fondos claros

orange-100 - Badges y fondos sutiles

Estados y Variantes
Pendiente: yellow-100 / yellow-700

Aceptado: blue-100 / blue-700

Preparando: orange-100 / orange-700

Listo: green-100 / green-700

En camino: purple-100 / purple-700

Entregado: green-100 / green-700

Cancelado: red-100 / red-700

🔧 MIDDLEWARE Y AUTENTICACIÓN
Middleware Configuración
El middleware maneja la autenticación y redirección basada en roles. Usa la tabla perfiles_usuario para determinar el rol del usuario y redirigir a la ruta correspondiente.

Roles y Rutas
Los roles están definidos en src/constants/roles.ts y las rutas en src/constants/rutas.ts. El middleware redirige automáticamente a:

Dueño → /dueno

Administrador → /administrador

Mesero → /mesero

Repartidor → /repartidor

Cocinero → /cocinero

Cajero → /cajero

Cliente → /cliente

Clientes Supabase
Client Components: createClient (cliente público)

Server Components: createSupabaseServerClient (con cookies)

Admin/Server Actions: createSupabaseAdminClient (service role key)

📋 CHECKLIST DE ENTREGA
Antes de considerar el código completo, verificar:

✅ Sin uso de any en TypeScript

✅ Componentes Server son async/await

✅ Componentes Client tienen 'use client'

✅ Imágenes usan Image de next/image

✅ Tailwind usa solo clases de utilidad

✅ Color principal es orange-500

✅ Formularios usan React Hook Form + Zod

✅ Estados de carga tienen componentes visuales

✅ Mensajes usan SweetAlert2 solo en hooks

✅ Texto de BD se transforma con .capitalize

✅ Estructura de feature completa: page.tsx + actions + hooks + schemas + components

🎯 OBJETIVO FINAL
Código limpio, mantenible y escalable que siga las mejores prácticas de Next.js 15, TypeScript estricto, y Tailwind CSS. Componentes reutilizables, separación clara de responsabilidades, y experiencia de usuario consistente.

Estructura por feature obligatoria para cada nueva funcionalidad.

Última actualización: Especificaciones vigentes para todas las IAs trabajando en el proyecto.
Versión: 2.0
Prioridad: Cumplimiento estricto requerido

debes ser mas esplicito con los nombres de los archivos y si viste la estructura debes comentar apl principio de cada archivo la ubicacion ademas debes usar ejempo obtener persolnal actions y useobtenetr perosna y eschema-obtener personal 

pp/(private)/dueno/personal/los nombre de los archivos deben ser mas especificon como obtenerpersonalAction.ts enpmpieza de nuevo