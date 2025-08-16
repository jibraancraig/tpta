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
  // Internationalization
  i18n: {
    locales: ["en", "es", "fr", "de", "pt", "ja", "zh", "ko"],
    defaultLocale: "en",
    localeDetection: true,
  },
}

module.exports = nextConfig
