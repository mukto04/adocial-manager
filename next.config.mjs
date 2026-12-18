import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  htmlLimitedBots: /.*/,
  experimental: {
    // inlineCss off: it also copies the full CSS into the RSC payload (~160 KB per page).
    optimizePackageImports: ["lucide-react", "framer-motion", "@icons-pack/react-simple-icons"],
  },
  images: {
    // WebP only: the dev optimizer hung encoding AVIF for some tiles (requests
    // never answered, tiles stayed blank). Sources are small WebPs already.
    formats: ["image/webp"],
  },
};

export default withNextIntl(nextConfig);
