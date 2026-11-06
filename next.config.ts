import type { NextConfig } from "next";

const GUVENLIK = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  // Depo dışındaki package-lock.json'ı köke saymasın diye.
  turbopack: { root: process.cwd() },
  async headers() {
    return [
      { source: "/:yol*", headers: GUVENLIK },
      // Uygulama bağlantıları: Apple dosyası uzantısız, JSON olarak sunulmalı.
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
