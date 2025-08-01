import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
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
        url: "https://theftylab.com/ftylab-logo.png",
        width: 584,
        height: 2282,
        alt: "FTY LAB Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FTY LAB - Elite Soccer Training in Watsonville, CA",
    description: "Train like a pro, with a pro. Elite soccer training facility in Watsonville, CA.",
    images: ["https://theftylab.com/ftylab-logo.png"],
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
    <html lang="en" className="smooth-scroll">
      <body className={`${inter.className} bg-brand-black`}>
        <GoogleAnalytics />
        <Navigation />
        <main className="pt-20 bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
