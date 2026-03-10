import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "FAQ | FTY LAB - Pricing, Booking & Training Questions",
  description: "Find answers to common questions about FTY LAB's soccer training programs, pricing, booking, facility, and policies. Everything you need to know before training.",
  keywords: "FTY LAB FAQ, soccer training questions, training pricing, booking sessions, Watsonville soccer",
  openGraph: {
    title: "Frequently Asked Questions - FTY LAB",
    description: "Get answers about pricing, scheduling, programs, and our facility. Everything you need to know about training at FTY LAB.",
    url: "https://theftylab.com/faq",
    images: [{ url: "https://theftylab.com/opengraph-image", width: 1200, height: 630, alt: "FTY LAB - Elite Soccer Training" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ - FTY LAB Pricing, Booking & Training Questions",
    description: "Get answers about pricing, scheduling, programs, and our facility. Everything you need to know about training at FTY LAB.",
    images: ["https://theftylab.com/opengraph-image"],
  },
  alternates: {
    canonical: "https://theftylab.com/faq",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does training cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1-on-1: $100/session or packs from $75/session (4-pack $360, 8-pack $680, 12-pack $900). 2-on-1: $50/player or 8-pack $400, 12-pack $540. Groups: $25-40/player depending on size. Field rentals: $200/hour single, $150/hour for 3+ hours.",
      },
    },
    {
      "@type": "Question",
      name: "Do packages expire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Packages are valid for 1 month from the date of purchase. We recommend scheduling sessions promptly to get the most value from your training.",
      },
    },
    {
      "@type": "Question",
      name: "What payment methods do you accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We accept major credit cards through our online booking system, as well as cash and Zelle.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer refunds?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All purchases are final. We do not offer refunds once payment is processed.",
      },
    },
    {
      "@type": "Question",
      name: "How do I book a session?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Book online through our Schedule page. Select your program type, choose a coach, and pick an available time slot. You'll receive a confirmation email immediately.",
      },
    },
    {
      "@type": "Question",
      name: "How far in advance should I book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend booking at least 48 hours in advance to secure your preferred time. Popular evening and weekend slots fill up quickly.",
      },
    },
    {
      "@type": "Question",
      name: "Can I reschedule a session?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sessions can be rescheduled with at least 24 hours notice through the booking system. Same-day cancellations or no-shows count as used sessions.",
      },
    },
    {
      "@type": "Question",
      name: "What age groups do you train?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We welcome players aged 5-18, with programs designed for different skill levels and developmental stages. Our coaches adapt training methods to each age group's needs.",
      },
    },
    {
      "@type": "Question",
      name: "What's the difference between 1-on-1 and 2-on-1?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1-on-1 offers maximum personalized attention and reps. 2-on-1 allows partner work and competitive drills with a training partner.",
      },
    },
    {
      "@type": "Question",
      name: "What makes FTY LAB different?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our coaches are current and former professional players with international experience. We focus on small group sizes, technical development, and creating a positive learning environment.",
      },
    },
    {
      "@type": "Question",
      name: "Where are you located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "121A Hall Rd, Watsonville, CA 95076. We're an indoor facility with year-round availability.",
      },
    },
    {
      "@type": "Question",
      name: "What are your hours?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Monday-Thursday: 7am-9pm. Friday: Private sessions. Saturday-Sunday: Camps and events. Hours may vary seasonally.",
      },
    },
    {
      "@type": "Question",
      name: "What should players bring?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Soccer turf/flat shoes, shin guards, a water bottle, and athletic wear. We provide all training equipment including balls and cones.",
      },
    },
    {
      "@type": "Question",
      name: "Is the facility indoors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we're a climate-controlled indoor facility with professional artificial turf. Training happens rain or shine.",
      },
    },
    {
      "@type": "Question",
      name: "How does group pricing work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "3-6 players: $40/player (1 hour). 7-10 players: $30/player (1 hour). 11+ players: $25/player (1 hour).",
      },
    },
    {
      "@type": "Question",
      name: "Can I book training for my team?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! We offer team training sessions and field rentals ($200/hour, or $150/hour for 3+ hours). All equipment included. Contact us to discuss your team's needs.",
      },
    },
    {
      "@type": "Question",
      name: "What's the 4v4 pickup soccer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "$10/session, limited to 20 adult players (18+). Winner-stays-on format focused on competitive play and fitness. Check our booking page for upcoming dates.",
      },
    },
  ],
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Script id="jsonld-faq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqJsonLd)}
      </Script>
      {children}
    </>
  );
}
