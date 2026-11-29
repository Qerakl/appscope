import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Отдельный каталог для сборки, чтобы `next build` не ломал кэш запущенного `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
