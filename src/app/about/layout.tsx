import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | FTY LAB - Meet Our Elite Coaching Staff",
  description: "Learn about FTY LAB's mission, meet our professional coaches including international players, and discover our training philosophy. Elite soccer training in Watsonville, CA.",
  keywords: "FTY LAB coaches, Walmer Martinez, Julio Varela, soccer training philosophy, Watsonville soccer facility",
  openGraph: {
    title: "About FTY LAB - Elite Soccer Training",
    description: "Meet our professional coaches with international experience. Learn about our mission to develop the next generation of soccer players.",
    url: "https://theftylab.com/about",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About FTY LAB - Meet Our Elite Coaching Staff",
    description: "Meet our professional coaches with international experience. Learn about our mission to develop the next generation of soccer players.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
