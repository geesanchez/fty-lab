import type { Metadata } from "next";
import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "1-on-1 Soccer Training | FTY LAB - Private Sessions in Watsonville, CA",
  description: "Private 1-on-1 soccer training at FTY LAB. $100/session or save with packs: 4-pack $360, 8-pack $680, 12-pack $900. Personalized coaching for ages 5-18 in Watsonville, CA.",
  keywords: "1-on-1 soccer training, private soccer coaching, personal soccer trainer, Watsonville soccer, youth soccer training",
  openGraph: {
    title: "1-on-1 Private Soccer Training - FTY LAB",
    description: "Personalized 1-on-1 soccer training starting at $100/session. Save with multi-session packs. Professional coaching in Watsonville, CA.",
    url: "https://theftylab.com/programs/one-on-one",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - 1-on-1 Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "1-on-1 Private Soccer Training - FTY LAB",
    description: "Personalized 1-on-1 soccer training starting at $100/session. Save with multi-session packs. Professional coaching in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/programs/one-on-one",
  },
};

export default function OneOnOnePage() {
  const config = OFFERINGS.oneOnOne;
  return (
    <div className="min-h-screen bg-white container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
      <p className="text-gray-600 mb-2">{config.description}</p>
      <p className="text-lg text-gray-700 mb-8">
        The fastest way to improve. Your child gets 100% of a professional coach's attention for a full hour -- customized drills, instant feedback, and a development plan built around their specific needs.
      </p>

      <h2 className="text-xl font-semibold mb-4">Choose Your Training Plan</h2>
      <div className="grid sm:grid-cols-2 gap-4 mb-8 max-w-2xl">
        {/* 12-Pack - Best Value */}
        <div className="relative bg-brand-gold/5 border-2 border-brand-gold rounded-lg p-6">
          <Badge className="absolute -top-3 left-4 bg-brand-gold text-brand-black border-brand-gold">Best Value</Badge>
          <div className="text-sm font-semibold text-gray-500 mb-1">12-Pack</div>
          <div className="text-3xl font-bold text-brand-gold">$75<span className="text-base text-gray-500">/session</span></div>
          <div className="text-sm text-gray-600 mt-1">$900 total</div>
          <div className="mt-2 text-sm font-semibold text-green-700">Save $300 vs. single sessions</div>
          <Button asChild className="w-full mt-4 bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>

        {/* 8-Pack - Most Popular */}
        <div className="relative bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
          <Badge className="absolute -top-3 left-4 bg-gray-800 text-white border-gray-800">Most Popular</Badge>
          <div className="text-sm font-semibold text-gray-500 mb-1">8-Pack</div>
          <div className="text-3xl font-bold">$85<span className="text-base text-gray-500">/session</span></div>
          <div className="text-sm text-gray-600 mt-1">$680 total</div>
          <div className="mt-2 text-sm font-semibold text-green-700">Save $120 vs. single sessions</div>
          <Button asChild variant="outline" className="w-full mt-4 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white font-semibold">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>

        {/* 4-Pack */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="text-sm font-semibold text-gray-500 mb-1">4-Pack</div>
          <div className="text-3xl font-bold">$90<span className="text-base text-gray-500">/session</span></div>
          <div className="text-sm text-gray-600 mt-1">$360 total</div>
          <div className="mt-2 text-sm font-semibold text-green-700">Save $40 vs. single sessions</div>
          <Button asChild variant="outline" className="w-full mt-4 font-semibold">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>

        {/* Single Session */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="text-sm font-semibold text-gray-500 mb-1">Single Session</div>
          <div className="text-3xl font-bold">$100<span className="text-base text-gray-500">/session</span></div>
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
        Our most popular program -- evening and weekend slots fill quickly. <Link href="/waitlist" className="underline hover:no-underline">Join our waitlist</Link> if your preferred time isn't available.
      </p>
    </div>
  );
}
