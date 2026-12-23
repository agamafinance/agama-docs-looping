/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Root → Overview
      {
        source: '/',
        destination: '/overview',
        permanent: false,
      },
      // Legacy /docs/* → new flat URLs (covers all old bookmarks/external links)
      {
        source: '/docs',
        destination: '/overview',
        permanent: true,
      },
      {
        source: '/docs/:path*',
        destination: '/:path*',
        permanent: true,
      },
      // Old /actors slug (already-redirected) → How It Works
      {
        source: '/actors',
        destination: '/how-it-works',
        permanent: true,
      },
      // Pages of the first version
      { source: '/introduction', destination: '/overview', permanent: false },
      { source: '/stellar/flow', destination: '/how-it-works', permanent: false },
      { source: '/security/settlement', destination: '/security/valuation', permanent: false },
      { source: '/security/oracle', destination: '/security/valuation', permanent: false },
      { source: '/api', destination: '/stellar/contracts', permanent: false },
      { source: '/sagusd/overview', destination: '/archive/sagusd/overview', permanent: false },
      { source: '/credit-vaults/overview', destination: '/archive/credit-vaults/overview', permanent: false },
      // Lending Pools was renamed Credit Vaults; keep the old links alive
      {
        source: '/lending-pools',
        destination: '/archive/credit-vaults/overview',
        permanent: true,
      },
      {
        source: '/lending-pools/:path*',
        destination: '/archive/credit-vaults/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
