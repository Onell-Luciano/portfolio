import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    // Résolutions et qualité plafonnées : assez pour l'écran, trop peu pour réutiliser le design.
    deviceSizes: [640, 750, 828, 1080],
    qualities: [60],
  },
};

export default withNextIntl(nextConfig);
