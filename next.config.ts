import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Otimizações para produção
  compress: true,
  poweredByHeader: false,
  
  // Fix para workspace root warning
  outputFileTracingRoot: __dirname,
  
  // Configuração de imagens
  images: {
    unoptimized: true,
    domains: ['enem-backend.onrender.com']
  },
  
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          }
        ]
      }
    ]
  }
};

export default nextConfig;
