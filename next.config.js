/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["cdn.teacherspayteachers.com", "www.teacherspayteachers.com"],
  },
  // Vercel deployment optimizations
  experimental: {
    serverComponentsExternalPackages: ["@supabase/supabase-js"],
  },
  // Ensure proper static generation
  trailingSlash: false,
  // Disable static optimization for dynamic routes
  dynamicParams: true,
}

module.exports = nextConfig
