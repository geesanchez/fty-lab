'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { DollarSign, Calendar, CircleDot, Building2, Users } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  icon: ReactNode;
  items: FAQItem[];
}

const FAQ_DATA: FAQCategory[] = [
  {
    title: 'Pricing & Packages',
    icon: <DollarSign className="w-5 h-5 text-brand-gold" strokeWidth={1.5} />,
    items: [
      {
        question: 'How much does training cost?',
        answer: '1-on-1: $100/session or packs from $75/session (4-pack $360, 8-pack $680, 12-pack $900). 2-on-1: $50/player or 8-pack $400, 12-pack $540. Groups: $25-40/player depending on size. Field rentals: $200/hour single, $150/hour for 3+ hours.',
      },
      {
        question: 'Do packages expire?',
        answer: 'Packages are valid for 1 month from the date of purchase. We recommend scheduling sessions promptly to get the most value from your training.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept major credit cards through our online booking system, as well as cash and Zelle.',
      },
      {
        question: 'Do you offer refunds?',
        answer: 'All purchases are final. We do not offer refunds once payment is processed.',
      },
    ],
  },
  {
    title: 'Booking & Scheduling',
    icon: <Calendar className="w-5 h-5 text-brand-gold" strokeWidth={1.5} />,
    items: [
      {
        question: 'How do I book a session?',
        answer: 'Book online through our Schedule page. Select your program type, choose a coach, and pick an available time slot. You\'ll receive a confirmation email immediately.',
      },
      {
        question: 'How far in advance should I book?',
        answer: 'We recommend booking at least 48 hours in advance to secure your preferred time. Popular evening and weekend slots fill up quickly.',
      },
      {
        question: 'Can I reschedule a session?',
        answer: 'Sessions can be rescheduled with at least 24 hours notice through the booking system. Same-day cancellations or no-shows count as used sessions.',
      },
      {
        question: 'What if I miss a session?',
        answer: 'Missed sessions are counted as used regardless of attendance. Players are responsible for attending their scheduled sessions.',
      },
      {
        question: 'Can I request a specific coach?',
        answer: 'Yes! When booking, you can select your preferred coach based on their availability. Each coach has their own calendar.',
      },
    ],
  },
  {
    title: 'Programs & Training',
    icon: <CircleDot className="w-5 h-5 text-brand-gold" strokeWidth={1.5} />,
    items: [
      {
        question: 'What age groups do you train?',
        answer: 'We welcome players aged 5-18, with programs designed for different skill levels and developmental stages. Our coaches adapt training methods to each age group\'s needs.',
      },
      {
        question: 'What\'s the difference between 1-on-1 and 2-on-1?',
        answer: '1-on-1 offers maximum personalized attention and reps. 2-on-1 allows partner work and competitive drills with a training partner.',
      },
      {
        question: 'Can I try a session before committing to a package?',
        answer: 'We do not offer trial sessions. Single sessions are available at $100 for 1-on-1 training if you want to start without a package commitment.',
      },
      {
        question: 'Do you offer goalkeeper training?',
        answer: 'Our coaches can incorporate goalkeeper-specific training into sessions. Contact us to discuss your specific needs.',
      },
      {
        question: 'What makes FTY LAB different from other training programs?',
        answer: 'Our coaches are active professional players with 300+ combined professional matches, including international caps and USL Championship experience. We keep groups small (max 12-15) so every player gets real coaching. And as a Watsonville-based facility run by local athletes, we are personally invested in developing players from our community.',
      },
    ],
  },
  {
    title: 'Facility & Logistics',
    icon: <Building2 className="w-5 h-5 text-brand-gold" strokeWidth={1.5} />,
    items: [
      {
        question: 'Where are you located?',
        answer: '121A Hall Rd, Watsonville, CA 95076. We\'re an indoor facility with year-round availability.',
      },
      {
        question: 'What are your hours?',
        answer: 'Monday-Thursday: 7am-9pm. Friday: Private sessions. Saturday-Sunday: Camps and events. Hours may vary seasonally.',
      },
      {
        question: 'Is parking available?',
        answer: 'Yes, there is ample free parking directly in front of the facility.',
      },
      {
        question: 'Can parents watch training sessions?',
        answer: 'Yes! We have a designated viewing area where parents can watch their children train.',
      },
      {
        question: 'What should players bring?',
        answer: 'Soccer turf/flat shoes, shin guards, a water bottle, and athletic wear. We provide all training equipment including balls and cones.',
      },
      {
        question: 'Is the facility indoors?',
        answer: 'Yes, we\'re a climate-controlled indoor facility with professional artificial turf. Training happens rain or shine.',
      },
    ],
  },
  {
    title: 'Groups & Teams',
    icon: <Users className="w-5 h-5 text-brand-gold" strokeWidth={1.5} />,
    items: [
      {
        question: 'How does group pricing work?',
        answer: '3-6 players: $40/player (1 hour). 7-10 players: $30/player (1 hour). 11+ players: $25/player (1 hour).',
      },
      {
        question: 'Can I book training for my team?',
        answer: 'Yes! We offer team training sessions and field rentals ($200/hour, or $150/hour for 3+ hours). All equipment included. Contact us to discuss your team\'s needs.',
      },
      {
        question: 'Do you host birthday parties or events?',
        answer: 'We offer field rentals for private events. Contact us to discuss availability and options.',
      },
      {
        question: 'What\'s the 4v4 pickup soccer?',
        answer: '$10/session, limited to 20 adult players (18+). Winner-stays-on format focused on competitive play and fitness. Check our booking page for upcoming dates.',
      },
    ],
  },
];

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="border border-gray-200 rounded-lg overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            aria-expanded={openIndex === idx}
            aria-controls={`faq-answer-${idx}`}
            className="w-full px-4 py-3 text-left flex justify-between items-center hover:bg-gray-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <span className="font-medium text-gray-900">{item.question}</span>
            <span className="text-brand-gold-accessible text-xl font-bold" aria-hidden="true">
              {openIndex === idx ? '−' : '+'}
            </span>
          </button>
          {openIndex === idx && (
            <div id={`faq-answer-${idx}`} className="px-4 pb-4 text-gray-600">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our programs, pricing, and facility
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          {FAQ_DATA.map((category, idx) => (
            <div key={idx} className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 border-2 border-brand-gold/30 rounded-lg flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold">{category.title}</h2>
              </div>
              <FAQAccordion items={category.items} />
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to see the difference?</h2>
          <p className="text-gray-300 mb-8">
            Still have questions? We're happy to help. Or if you're ready to get started, book your first session today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
              <Link href="/contact">Book a Session</Link>
            </Button>
            <Button asChild variant="outline" className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black font-semibold">
              <Link href="/programs">View Programs</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
