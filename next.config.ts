import type { NextConfig } from "next";

// 165 — TQN Qodiriah Naqsabandiyah Knowledge Platform
// Single-route SPA + knowledge APIs. Standalone output for VPS/server Node.
const nextConfig: NextConfig = {
  output: "standalone",
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true },
  reactStrictMode: false,
  // PSI hygiene: no fingerprinting header, keep gzip on
  poweredByHeader: false,
  // Kirim db/custom.db ke dalam bundle server (Vercel lambda & trace)
  // — dibaca saat runtime oleh resolver di src/lib/db.ts, sehingga
  // CMS/Ruang Admin bisa login dan memakai data sungguhan.
  outputFileTracingIncludes: {
    "/**": ["./db/custom.db"],
    "/api/**": ["./db/custom.db"],
  },
};

export default nextConfig;
