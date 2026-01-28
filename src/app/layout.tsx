import type { Metadata } from "next";
import { Inter, Bebas_Neue } from 'next/font/google';
import "./globals.css";
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Script from 'next/script';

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

export const metadata: Metadata = {
  metadataBase: new URL("https://theftylab.com"),
  title: "FTY LAB - Elite Soccer Training in Watsonville, CA",
  icons: {
    icon: "/ftylab-logo.png",
    shortcut: "/ftylab-logo.png",
    apple: "/ftylab-logo.png",
  },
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
            sameAs: [
              'https://www.instagram.com/fty.lab/',
              'https://book-ftylab.as.me/',
            ],
            openingHoursSpecification: [
              { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday'], opens: '07:00', closes: '21:00' },
              { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday'], opens: '07:00', closes: '21:00' },
              { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday','Sunday'], opens: '08:00', closes: '20:00' },
            ],
            priceRange: '$$'
          })}
        </Script>
        <GoogleAnalytics />
        <Navigation />
        <main id="main-content" className="pt-20 bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
