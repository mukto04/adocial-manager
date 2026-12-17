import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // WebP only: the dev optimizer hung encoding AVIF for some tiles (requests
    // never answered, tiles stayed blank). Sources are small WebPs already.
    formats: ["image/webp"],
  },
};

export default withNextIntl(nextConfig);
