import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule | FTY LAB - View Availability & Book Sessions",
  description: "View coach availability and book soccer training sessions at FTY LAB. 1-on-1, 2-on-1, group sessions, 4v4 pickup, and field rentals available.",
  keywords: "book soccer training, schedule sessions, coach availability, FTY LAB booking",
  openGraph: {
    title: "Schedule Training - FTY LAB",
    description: "View availability and book your soccer training session. Choose from 1-on-1, 2-on-1, groups, pickup, or field rentals.",
  },
};

export default function ScheduleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
