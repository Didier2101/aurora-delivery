// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    domains: [
      'spdrxgakaultqwzukcuu.supabase.co', // Tu dominio de Supabase storage
    ],
    // Opcional: También puedes usar remotePatterns para más control
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'spdrxgakaultqwzukcuu.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

module.exports = nextConfig