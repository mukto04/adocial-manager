import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  distDir: process.env.NEXT_DIST_DIR || ".next",
  htmlLimitedBots: /.*/,
  // LAN testing (phone / other devices) via this machine's IP.
  allowedDevOrigins: ["192.168.68.124"],
  webpack(config) {
    // next-intl's plugin loads @eloqnt/messages, whose dynamic import() webpack's
    // persistent cache can't trace: it logs a harmless warning on every compile.
    config.infrastructureLogging = { ...config.infrastructureLogging, level: "error" };
    return config;
  },
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion", "@icons-pack/react-simple-icons"],
  },
  images: {
    unoptimized: true,
    // WebP only: the dev optimizer hung encoding AVIF for some tiles (requests
    // never answered, tiles stayed blank). Sources are small WebPs already.
    formats: ["image/webp"],
  },
};

export default withNextIntl(nextConfig);
