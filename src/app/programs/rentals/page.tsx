import type { Metadata } from "next";
import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Field Rentals | FTY LAB - Indoor Soccer Facility in Watsonville, CA",
  description: "Rent FTY LAB's professional indoor soccer field for $250/hour. Perfect for team training, events, and private sessions in Watsonville, CA.",
  keywords: "soccer field rental, indoor field rental Watsonville, soccer facility rental, team training field, private soccer field",
  openGraph: {
    title: "Indoor Field Rentals - FTY LAB",
    description: "Rent our professional indoor soccer field for $250/hour. Ideal for team training, events, and private sessions in Watsonville, CA.",
    url: "https://theftylab.com/programs/rentals",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Field Rentals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indoor Field Rentals - FTY LAB",
    description: "Rent our professional indoor soccer field for $250/hour. Ideal for team training, events, and private sessions in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/programs/rentals",
  },
};

export default function RentalsPage() {
  const config = OFFERINGS.rentals;
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
        <p className="text-gray-600 mb-6">Reserve our professional indoor facility for team training, events, or private sessions.</p>

        <h2 className="text-xl font-semibold mb-4">Pricing</h2>
        <div className="max-w-xs mb-8">
          <div className="bg-gray-50 border-2 border-brand-gold rounded-lg p-6 text-center">
            <div className="text-sm font-semibold text-gray-500 mb-1">1 Hour Field Rental</div>
            <div className="text-3xl font-bold text-brand-gold">$250<span className="text-base text-gray-500">/hour</span></div>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-8 max-w-lg">
          All equipment available for use. Contact us to discuss your needs and get a custom quote.
        </p>

        <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
          <Link href="/contact">
            Contact Us to Reserve
          </Link>
        </Button>
      </div>
    </div>
  );
}
