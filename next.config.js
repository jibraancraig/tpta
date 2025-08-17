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
}

module.exports = nextConfig
