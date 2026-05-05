import type { Metadata, Viewport } from "next";
import { Inter, Bebas_Neue } from 'next/font/google';
import "./globals.css";
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import ChatWidget from '@/components/ChatWidget';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display'
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://theftylab.com"),
  title: "FTY LAB - Elite Soccer Training in Watsonville, CA",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/ftylab-logo.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/ftylab-logo.png", sizes: "180x180" },
      { url: "/ftylab-logo.png", sizes: "152x152" },
      { url: "/ftylab-logo.png", sizes: "120x120" },
    ],
  },
  manifest: "/site.webmanifest",
  description: "Elite soccer training facility in Watsonville, CA. Train like a pro, with a pro. Professional coaching, small group training for ages 5-18.",
  keywords: "soccer training, football training, Watsonville, elite coaching, youth soccer, professional training, soccer camps, private training, 4v4 pickup soccer",
  authors: [{ name: "FTY LAB" }],
  creator: "FTY LAB",
  publisher: "FTY LAB",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "FTY LAB - Elite Soccer Training in Watsonville, CA",
    description: "Train like a pro, with a pro. Elite soccer training facility in Watsonville, CA. Professional coaching for ages 5-18.",
    type: "website",
    locale: "en_US",
    url: "https://theftylab.com",
    siteName: "FTY LAB",
    images: [
      {
        url: "https://theftylab.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FTY LAB - Elite Soccer Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FTY LAB - Elite Soccer Training in Watsonville, CA",
    description: "Train like a pro, with a pro. Elite soccer training facility in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`smooth-scroll ${inter.variable} ${bebasNeue.variable}`}>
      <body className={`${inter.className} bg-brand-black`}>
        {/* Skip link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only fixed top-2 left-2 z-[100] bg-black text-white px-4 py-2 rounded"
        >
          Skip to content
        </a>
        {/* Performance hints */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* JSON-LD: LocalBusiness / SportsActivityLocation */}
        <Script id="jsonld-localbusiness" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SportsActivityLocation',
            name: 'FTY LAB',
            url: 'https://theftylab.com',
            logo: 'https://theftylab.com/ftylab-logo.png',
            image: 'https://theftylab.com/ftylab-logo.png',
            telephone: '+1-831-359-1586',
            email: 'ftylab831@gmail.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '121A Hall Rd',
              addressLocality: 'Watsonville',
              addressRegion: 'CA',
              postalCode: '95076',
              addressCountry: 'US',
            },
            description: 'Elite soccer training facility in Watsonville, CA. Professional coaching for ages 5-18.',
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 36.9241,
              longitude: -121.7530,
            },
            sameAs: [
              'https://www.instagram.com/fty.lab/',
              'https://book-ftylab.as.me/',
            ],
            openingHoursSpecification: [
              { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday'], opens: '07:00', closes: '21:00' },
              { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday'], opens: '07:00', closes: '21:00' },
              { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday','Sunday'], opens: '08:00', closes: '20:00' },
            ],
            priceRange: '$$',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '5',
              reviewCount: '3',
              bestRating: '5',
              worstRating: '1'
            },
            review: [
              {
                '@type': 'Review',
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: '5',
                  bestRating: '5'
                },
                author: {
                  '@type': 'Person',
                  name: 'John Smith'
                },
                reviewBody: "My son's ball control and confidence have improved dramatically since joining FTY LAB. The coaches really know how to develop young talent."
              },
              {
                '@type': 'Review',
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: '5',
                  bestRating: '5'
                },
                author: {
                  '@type': 'Person',
                  name: 'Maria Rodriguez'
                },
                reviewBody: "Training at FTY LAB has taken my game to the next level. The technical drills and tactical training are exactly what I needed for high school soccer."
              },
              {
                '@type': 'Review',
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: '5',
                  bestRating: '5'
                },
                author: {
                  '@type': 'Person',
                  name: 'David Wilson'
                },
                reviewBody: "The small group sizes mean my daughter gets individual attention. She looks forward to every training session and has made great friends too."
              }
            ]
          })}
        </Script>
        <GoogleAnalytics />
        <Navigation />
        <main id="main-content" className="pt-20">
          {children}
        </main>
        <Footer />
        {process.env.NEXT_PUBLIC_CHAT_ENABLED === "true" && <ChatWidget />}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
