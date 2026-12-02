import type { NextConfig } from "next";

/**
 * Legacy WordPress URLs are preserved:
 *  - Product pages keep their exact /services/<slug>/ paths.
 *  - /about-us/, /our-team/ and /contact-us/ keep their paths.
 *  - Category pages under the misspelt /our-servcies/ path permanently
 *    redirect to the new /insurance-solutions/ structure.
 */
const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
  },
  async redirects() {
    const s = "/insurance-solutions";
    return [
      { source: "/our-servcies/", destination: `${s}/`, permanent: true },
      { source: "/our-services/", destination: `${s}/`, permanent: true },
      { source: "/our-servcies/corporate-products/", destination: `${s}/corporate/`, permanent: true },
      { source: "/our-servcies/corporate-products/general-insurance/", destination: `${s}/corporate/#general-insurance`, permanent: true },
      { source: "/our-servcies/corporate-products/life-insurance/", destination: `${s}/corporate/#life-insurance`, permanent: true },
      { source: "/our-servcies/corporate-products/employee-benefits/", destination: `${s}/corporate/#employee-benefits`, permanent: true },
      { source: "/our-servcies/corporate-products/liability-specility-insurance/", destination: `${s}/corporate/#liability-specialty-insurance`, permanent: true },
      { source: "/our-servcies/retail-products/", destination: `${s}/retail/`, permanent: true },
      { source: "/about-us/why-pearl/", destination: "/about-us/#why-pearl", permanent: true },
      { source: "/about-us/purpose/", destination: "/about-us/#purpose", permanent: true },
      { source: "/leadership/", destination: "/our-team/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
