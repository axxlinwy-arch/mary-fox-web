import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Preserve bookmarks for sections from the old multi-page site.
    return [
      "/about", "/artists", "/artists/:slug", "/book", "/contacts",
      "/education", "/education/:slug", "/shop", "/studio", "/vacancies",
    ].map((source) => ({ source, destination: "/", permanent: false }));
  },
  images: {
    localPatterns: [{ pathname: "/assets/euphoria/**", search: "" }],
    qualities: [75, 95],
  },
  async headers() {
    const policy = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'", // Static Next.js hydration scripts
      "style-src 'self' 'unsafe-inline'", // Motion and dynamic styles
      "img-src 'self' data: blob:",
      "object-src 'none'",
      "base-uri 'none'",
      "frame-ancestors 'self'",
      "form-action 'self'",
    ].join("; ");
    return [
      ...(process.env.NODE_ENV === "production"
        ? [{
            source: "/:path((?!documents/).*)",
            headers: [{ key: "Content-Security-Policy", value: policy }],
          }]
        : []),
      {
        source: "/documents/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
