/** @type {import('next').NextConfig} */
const backendUrl = (process.env.BACKEND_API_URL || "http://localhost:5000").replace(/\/$/, "");

const nextConfig = {
  async rewrites() {
    return [{ source: "/backend-api/:path*", destination: `${backendUrl}/:path*` }];
  },
};

export default nextConfig;
