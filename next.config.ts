import type { NextConfig } from 'next'

const navui = 'https://www.navui.dev'

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: { viewTransition: true },
  async redirects() {
    return [
      // Preserve old bookmarks without serving NavUI from this application.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'ui.navdeepsingh.dev' }],
        destination: `${navui}/:path*`,
        permanent: true,
      },
      { source: '/ui/:path*', destination: `${navui}/:path*`, permanent: true },
      { source: '/r/:path*', destination: `${navui}/r/:path*`, permanent: true },
      {
        source: '/components/:path*',
        destination: `${navui}/components/:path*`,
        permanent: true,
      },
      { source: '/blocks/:path*', destination: `${navui}/blocks/:path*`, permanent: true },
      { source: '/projects', destination: '/', permanent: false },
    ]
  },
}

export default nextConfig
