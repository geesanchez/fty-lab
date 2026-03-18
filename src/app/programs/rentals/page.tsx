import type { Metadata } from "next";
import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Field Rentals | FTY LAB - Indoor Soccer Facility in Watsonville, CA",
  description: "Rent FTY LAB's professional indoor soccer field for $200/hour or $150/hour for 3+ hours. Perfect for team training, events, and private sessions in Watsonville, CA.",
  keywords: "soccer field rental, indoor field rental Watsonville, soccer facility rental, team training field, private soccer field",
  openGraph: {
    title: "Indoor Field Rentals - FTY LAB",
    description: "Rent our professional indoor soccer field starting at $150/hour. Ideal for team training, events, and private sessions in Watsonville, CA.",
    url: "https://theftylab.com/programs/rentals",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Field Rentals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indoor Field Rentals - FTY LAB",
    description: "Rent our professional indoor soccer field starting at $150/hour. Ideal for team training, events, and private sessions in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/programs/rentals",
  },
};

export default function RentalsPage() {
  const config = OFFERINGS.rentals;
  return (
    <div className="min-h-screen bg-white container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-6">Reserve our professional indoor facility for team training, events, or private sessions.</p>

      <h2 className="text-xl font-semibold mb-4">Pricing</h2>
      <div className="grid sm:grid-cols-2 gap-4 mb-8 max-w-lg">
        <div className="relative bg-brand-gold/5 border-2 border-brand-gold rounded-lg p-6 text-center">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-black text-xs font-semibold px-3 py-1 rounded-md whitespace-nowrap">Best Value</span>
          <div className="text-sm font-semibold text-gray-500 mb-1">3+ Hours</div>
          <div className="text-3xl font-bold text-brand-gold">$150<span className="text-base text-gray-500">/hour</span></div>
          <div className="mt-2 text-xs font-semibold text-green-700">Save $50/hr vs. single hour</div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
          <div className="text-sm font-semibold text-gray-500 mb-1">Single Hour</div>
          <div className="text-3xl font-bold">$200<span className="text-base text-gray-500">/hour</span></div>
          <div className="text-sm text-gray-600 mt-2">No commitment</div>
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
  );
}
