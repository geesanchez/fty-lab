import type { Metadata } from "next";
import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "2-on-1 Soccer Training | FTY LAB - Partner Sessions in Watsonville, CA",
  description: "2-on-1 soccer training at FTY LAB. $50/player per session or save with packs: 8-pack $400, 12-pack $540. Train with a partner and a professional coach in Watsonville, CA.",
  keywords: "2-on-1 soccer training, partner soccer training, semi-private soccer coaching, Watsonville soccer, youth soccer",
  openGraph: {
    title: "2-on-1 Partner Soccer Training - FTY LAB",
    description: "Train with a partner at $50/player per session. Save with multi-session packs. Professional coaching in Watsonville, CA.",
    url: "https://theftylab.com/programs/two-on-one",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - 2-on-1 Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "2-on-1 Partner Soccer Training - FTY LAB",
    description: "Train with a partner at $50/player per session. Save with multi-session packs. Professional coaching in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/programs/two-on-one",
  },
};

export default function TwoOnOnePage() {
  const config = OFFERINGS.twoOnOne;
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
        <p className="text-gray-600 mb-2">{config.description}</p>
        <p className="text-lg text-gray-700 mb-8">
          Perfect for siblings, teammates, or training partners. Get the benefits of private coaching at half the price -- with the added competition and energy of training with someone at your level.
        </p>

        <h2 className="text-xl font-semibold mb-4">Choose Your Training Plan</h2>
        <p className="text-sm text-gray-500 mb-4">Prices shown are per player. Both players must purchase.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-3xl">
          {/* 12-Pack - Best Value */}
          <div className="relative bg-brand-gold/5 border-2 border-brand-gold rounded-lg p-6">
            <Badge className="absolute -top-3 left-4 bg-brand-gold text-brand-black border-brand-gold">Best Value</Badge>
            <div className="text-sm font-semibold text-gray-500 mb-1">12-Pack</div>
            <div className="text-3xl font-bold text-brand-gold">$45<span className="text-base text-gray-500">/session</span></div>
            <div className="text-sm text-gray-600 mt-1">$540 total per player</div>
            <div className="mt-2 text-sm font-semibold text-green-700">Save $60 vs. single sessions</div>
            <Button asChild className="w-full mt-4 bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* 8-Pack */}
          <div className="relative bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
            <Badge className="absolute -top-3 left-4 bg-gray-800 text-white border-gray-800">Most Popular</Badge>
            <div className="text-sm font-semibold text-gray-500 mb-1">8-Pack</div>
            <div className="text-3xl font-bold">$50<span className="text-base text-gray-500">/session</span></div>
            <div className="text-sm text-gray-600 mt-1">$400 total per player</div>
            <Button asChild variant="outline" className="w-full mt-4 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white font-semibold">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Single Session */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <div className="text-sm font-semibold text-gray-500 mb-1">Single Session</div>
            <div className="text-3xl font-bold">$50<span className="text-base text-gray-500">/session</span></div>
            <div className="text-sm text-gray-600 mt-1">No commitment</div>
            <Button asChild variant="outline" className="w-full mt-4 font-semibold">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>
        </div>

        <p className="text-sm text-gray-500 max-w-2xl mb-6">
          All sessions are 60 minutes with a professional coach. Pack sessions can be scheduled at your convenience.
        </p>
        <p className="text-sm text-brand-gold font-medium max-w-2xl">
          Great for siblings or teammates who want to train together. <Link href="/contact" className="underline hover:no-underline">Contact us</Link> to get started.
        </p>
      </div>
    </div>
  );
}
