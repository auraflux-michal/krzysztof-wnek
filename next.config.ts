import type { NextConfig } from 'next'

const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: '/sesja', destination: '/sesja/index.html' },
      { source: '/sesja/dziekuje', destination: '/sesja/dziekuje/index.html' },
    ]
  },
  async headers() {
    return [
      { source: '/sesja', headers: noindex },
      { source: '/sesja/:path*', headers: noindex },
    ]
  },
}

export default nextConfig
