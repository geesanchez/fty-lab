import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join the Waitlist | FTY LAB - Soccer Training in Watsonville, CA",
  description: "Sessions filling up fast! Join the FTY LAB waitlist for 1-on-1, 2-on-1, group soccer training, pickup games, and field rentals in Watsonville, CA.",
  keywords: "FTY LAB waitlist, soccer training waitlist, Watsonville soccer, join waitlist, training availability",
  openGraph: {
    title: "Join the Waitlist - FTY LAB",
    description: "Sessions filling up fast! Sign up for the waitlist and we'll reach out as soon as a spot opens up at FTY LAB in Watsonville, CA.",
    url: "https://theftylab.com/waitlist",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Join the Waitlist - FTY LAB",
    description: "Sessions filling up fast! Sign up for the waitlist and we'll reach out as soon as a spot opens up at FTY LAB in Watsonville, CA.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/waitlist",
  },
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
