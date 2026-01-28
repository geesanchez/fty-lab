import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | FTY LAB - Pricing, Booking & Training Questions",
  description: "Find answers to common questions about FTY LAB's soccer training programs, pricing, booking, facility, and policies. Everything you need to know before training.",
  keywords: "FTY LAB FAQ, soccer training questions, training pricing, booking sessions, Watsonville soccer",
  openGraph: {
    title: "Frequently Asked Questions - FTY LAB",
    description: "Get answers about pricing, scheduling, programs, and our facility. Everything you need to know about training at FTY LAB.",
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
