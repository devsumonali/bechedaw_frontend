import type { NextConfig } from "next";

/**
 * With NEXT_PUBLIC_API_URL=same-origin the browser calls /api on this site and Next.js forwards
 * the request to BACKEND_URL. Sign-in cookies are then first-party in every browser.
 */
const backendUrl = process.env.BACKEND_URL?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  reactCompiler: true,
  redirects() {
    return [
      { source: "/dashboard/buyer/:path*", destination: "/dashboard/user/:path*", permanent: false },
      { source: "/dashboard/seller/create-listing", destination: "/dashboard/seller/listings/create", permanent: false },
      { source: "/dashboard/seller/become-seller", destination: "/become-a-seller", permanent: false },
    ];
  },
  rewrites() {
    return backendUrl ? [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }] : [];
  },
};

export default nextConfig;
