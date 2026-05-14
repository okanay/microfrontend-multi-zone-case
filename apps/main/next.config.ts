import type { NextConfig } from 'next'
const { PROFILE_URL } = process.env

const nextConfig: NextConfig = {
  experimental: {
    typedEnv: true,
  },
  typedRoutes: true,
  reactCompiler: true,
  transpilePackages: ['@repo/next'],
  async rewrites() {
    return [
      {
        source: '/profile',
        destination: `${PROFILE_URL}/profile`,
      },
      {
        source: '/profile/:path+',
        destination: `${PROFILE_URL}/profile/:path+`,
      },
      {
        source: '/profile-static/_next/:path+',
        destination: `${PROFILE_URL}/profile-static/_next/:path+`,
      },
    ]
  },
}

export default nextConfig
