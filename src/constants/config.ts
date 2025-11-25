// src/constants/config.ts

export const APP_CONFIG = {
    NOMBRE_APP: 'DeliveryPro',
    VERSION: '1.0.0',
    SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    BUCKETS: {
        LOGOS: 'logos-restaurantes',
        PRODUCTOS: 'productos',
    },
} as const;
