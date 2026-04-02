/** @type {import('next').NextConfig} */

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googletagmanager.com *.google-analytics.com *.tidio.co *.tidiochat.com acuityscheduling.com embed.acuityscheduling.com challenges.cloudflare.com va.vercel-scripts.com;
  style-src 'self' 'unsafe-inline' fonts.googleapis.com *.tidio.co *.tidiochat.com;
  img-src 'self' data: blob: *.google-analytics.com *.googletagmanager.com *.tidio.co *.tidiochat.com;
  font-src 'self' fonts.gstatic.com *.tidio.co *.tidiochat.com;
  frame-src 'self' acuityscheduling.com *.acuityscheduling.com google.com *.google.com challenges.cloudflare.com;
  connect-src 'self' *.google-analytics.com *.analytics.google.com *.googletagmanager.com api.anthropic.com *.tidio.co *.tidiochat.com vitals.vercel-insights.com va.vercel-scripts.com formspree.io *.formspree.io *.substackapi.com;
  media-src 'self' blob:;
  object-src 'none';
  base-uri 'self';
  form-action 'self' formspree.io *.formspree.io;
  frame-ancestors 'none';
`;

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\s{2,}/g, ' ').trim(),
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "source.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/',
        headers: securityHeaders,
      },
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
