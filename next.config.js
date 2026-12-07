/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Header noindex su tutte le risposte (pagine, immagini, PDF, API):
  // impedisce l'indicizzazione anche delle risorse che non hanno meta tag
  // Dopo il matrimonio il QR code degli inviti (/confirm?id=...) porta alla
  // pagina Foto. La query string viene mantenuta, così /foto può salutare
  // l'ospite per nome. Non permanente: si può tornare indietro senza cache.
  async redirects() {
    return [
      { source: '/confirm', destination: '/foto', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noimageindex' },
        ],
      },
    ]
  },
  serverExternalPackages: [
    'puppeteer-core',
    '@sparticuz/chromium',
  ],
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Exclude chromium packages from bundling
      config.externals = config.externals || []
      config.externals.push({
        'puppeteer-core': 'commonjs puppeteer-core',
        '@sparticuz/chromium': 'commonjs @sparticuz/chromium',
      })
    }
    return config
  },
  // Turbopack configuration (empty to silence warning)
  turbopack: {},
}

module.exports = nextConfig
