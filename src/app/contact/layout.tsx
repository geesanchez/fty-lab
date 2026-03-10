import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | FTY LAB - Book Training in Watsonville, CA",
  description: "Contact FTY LAB to book soccer training sessions. Visit us at 121A Hall Rd, Watsonville, CA 95076. Call (831) 359-1586 or email ftylab831@gmail.com.",
  keywords: "contact FTY LAB, book soccer training, Watsonville soccer facility, 121A Hall Rd",
  openGraph: {
    title: "Contact FTY LAB - Book Your Training Session",
    description: "Ready to train? Contact us to book sessions. Located at 121A Hall Rd, Watsonville, CA. Call, email, or visit our facility.",
    url: "https://theftylab.com/contact",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact FTY LAB - Book Your Training Session",
    description: "Ready to train? Contact us to book sessions. Located at 121A Hall Rd, Watsonville, CA. Call, email, or visit our facility.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
