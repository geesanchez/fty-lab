import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | FTY LAB - Meet Our Elite Coaching Staff",
  description: "Learn about FTY LAB's mission, meet our professional coaches including international players, and discover our training philosophy. Elite soccer training in Watsonville, CA.",
  keywords: "FTY LAB coaches, Walmer Martinez, Julio Varela, soccer training philosophy, Watsonville soccer facility",
  openGraph: {
    title: "About FTY LAB - Elite Soccer Training",
    description: "Meet our professional coaches with international experience. Learn about our mission to develop the next generation of soccer players.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
