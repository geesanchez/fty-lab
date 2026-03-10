import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Programs | FTY LAB - 1-on-1, Group & Field Rentals",
  description: "Explore FTY LAB's soccer training programs: 1-on-1 sessions ($100), 2-on-1 training ($50/player), group sessions, 4v4 pickup, and field rentals. Ages 5-18.",
  keywords: "soccer training programs, 1-on-1 soccer training, group soccer training, field rental Watsonville, youth soccer programs",
  openGraph: {
    title: "Soccer Training Programs - FTY LAB",
    description: "1-on-1 training, 2-on-1 sessions, group training, and field rentals. Professional coaching for ages 5-18 in Watsonville, CA.",
    url: "https://theftylab.com/programs",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soccer Training Programs - FTY LAB",
    description: "1-on-1 training, 2-on-1 sessions, group training, and field rentals. Professional coaching for ages 5-18 in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/programs",
  },
};

export default function ProgramsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
