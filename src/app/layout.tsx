import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "FTY LAB - Elite Soccer Training in Watsonville, CA",
  description: "Elite soccer training facility in Watsonville, CA. Train like a pro, with a pro. Professional coaching, small group training for ages 5-18.",
  keywords: "soccer training, football training, Watsonville, elite coaching, youth soccer, professional training",
  openGraph: {
    title: "FTY LAB - Elite Soccer Training",
    description: "Train like a pro, with a pro. Elite soccer training facility in Watsonville, CA.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="smooth-scroll">
      <body className={inter.className}>
        <GoogleAnalytics />
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
