import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Programs | FTY LAB - 1-on-1, Group & Field Rentals",
  description: "Explore FTY LAB's soccer training programs: 1-on-1 sessions ($100), 2-on-1 training ($50/player), group sessions, 4v4 pickup, and field rentals. Ages 5-18.",
  keywords: "soccer training programs, 1-on-1 soccer training, group soccer training, field rental Watsonville, youth soccer programs",
  openGraph: {
    title: "Soccer Training Programs - FTY LAB",
    description: "1-on-1 training, 2-on-1 sessions, group training, and field rentals. Professional coaching for ages 5-18 in Watsonville, CA.",
  },
};

export default function ProgramsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
