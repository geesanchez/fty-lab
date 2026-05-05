import type { Metadata } from "next";
import { OFFERINGS } from '@/lib/acuity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Group Soccer Training | FTY LAB - Team Sessions in Watsonville, CA",
  description: "Group soccer training at FTY LAB starting at $25/player. 3-6 players $40/each, 7-10 players $30/each, 11+ players $25/each. Professional coaching in Watsonville, CA.",
  keywords: "group soccer training, team soccer training, small group soccer, Watsonville soccer, youth group training",
  openGraph: {
    title: "Group Soccer Training - FTY LAB",
    description: "Group training sessions from $25-40/player. Bring your team for professional coaching at our Watsonville, CA facility.",
    url: "https://theftylab.com/programs/groups",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Group Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Group Soccer Training - FTY LAB",
    description: "Group training sessions from $25-40/player. Bring your team for professional coaching at our Watsonville, CA facility.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/programs/groups",
  },
};

export default function GroupsPage() {
  const config = OFFERINGS.groups;
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{config.title}</h1>
        <p className="text-gray-600 mb-2">{config.description}</p>
        <p className="text-lg text-gray-700 mb-8">
          Professional coaching for your whole team or training group. The more players you bring, the more affordable it gets.
        </p>

        <h2 className="text-xl font-semibold mb-4">Pricing by Group Size</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-3xl">
          <div className="relative bg-brand-gold/5 border-2 border-brand-gold rounded-lg p-6 text-center">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-black text-xs font-semibold px-3 py-1 rounded-md">Best Rate</span>
            <div className="text-sm font-semibold text-gray-500 mb-1">11+ Players</div>
            <div className="text-3xl font-bold text-brand-gold">$25<span className="text-base text-gray-500">/player</span></div>
            <div className="text-sm text-gray-600 mt-1">1 hour session</div>
            <div className="mt-2 text-xs font-semibold text-green-700">38% less than small groups</div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-sm font-semibold text-gray-500 mb-1">7-10 Players</div>
            <div className="text-3xl font-bold">$30<span className="text-base text-gray-500">/player</span></div>
            <div className="text-sm text-gray-600 mt-1">1 hour session</div>
            <div className="mt-2 text-xs font-semibold text-green-700">25% less than small groups</div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-sm font-semibold text-gray-500 mb-1">3-6 Players</div>
            <div className="text-3xl font-bold">$40<span className="text-base text-gray-500">/player</span></div>
            <div className="text-sm text-gray-600 mt-1">1 hour session</div>
          </div>
        </div>

        <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
          <Link href="/contact">
            Contact Us to Book
          </Link>
        </Button>
      </div>
    </div>
  );
}
