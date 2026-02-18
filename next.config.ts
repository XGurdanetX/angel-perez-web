import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimización de imágenes para producción
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  // Compresión habilitada
  compress: true,
  // Eliminar console.log en producción
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
