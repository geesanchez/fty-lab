'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { Clock } from 'lucide-react';

const ScrollAnimations = dynamic(() => import('@/components/ScrollAnimations'), { ssr: false });
import NewsletterSignup from '@/components/NewsletterSignup';

export default function Programs() {
  const heroRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen bg-white">
      <ScrollAnimations
        heroRef={heroRef}
        programsRef={programsRef}
        faqRef={faqRef}
      />
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[50vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 hero-gradient">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/5 to-transparent"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto text-center relative z-10 py-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 hero-text text-black">Training Programs</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto hero-text leading-relaxed">
            From private 1-on-1 sessions to group clinics, find the program that fits your player's goals. Every session is coached by current or former professionals.
          </p>
        </div>
        
        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20 fill-white">
            <path d="M0,80 C360,0 1080,0 1440,80 L1440,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* Programs Grid */}
      <section ref={programsRef} className="py-20 px-4">
        <div className="container mx-auto">
          {/* Private Training Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-2 scroll-reveal">Private Training</h2>
            <p className="text-gray-600 mb-6 scroll-reveal">Dedicated coaching tailored to your goals. Packs offer the best value for consistent development.</p>
            <div className="grid md:grid-cols-2 gap-8">

              {/* 1-on-1 Training */}
              <Card className="relative hover-gold-border program-card apple-hover border-2 border-brand-gold">
                <div className="absolute -top-3 left-4 z-10">
                  <Badge className="bg-brand-gold text-brand-black border-brand-gold text-sm px-3">Most Popular</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">1-on-1 Training</CardTitle>
                  <div className="text-lg text-gray-600">From <span className="text-4xl font-bold text-brand-gold">$75</span>/session with packs</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-gray-600">Private training tailored to the individual. Maximum reps and fully customized coaching.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm">12-Pack</span>
                      <span className="text-sm"><span className="font-bold text-brand-gold-accessible">$75/session</span> <span className="text-gray-400 line-through">$100</span></span>
                    </div>
                    <div className="text-xs text-green-700 font-semibold text-right">Save $300</div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm">8-Pack</span>
                      <span className="text-sm"><span className="font-bold">$85/session</span> <span className="text-gray-400 line-through">$100</span></span>
                    </div>
                    <div className="text-xs text-green-700 font-semibold text-right">Save $120</div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm">4-Pack</span>
                      <span className="text-sm"><span className="font-bold">$90/session</span> <span className="text-gray-400 line-through">$100</span></span>
                    </div>
                    <div className="text-xs text-green-700 font-semibold text-right">Save $40</div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-sm text-gray-500">Single Session</span>
                      <span className="text-sm text-gray-500">$100/session</span>
                    </div>
                  </div>
                  <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                    <Link href="/programs/one-on-one">View Plans</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* 2-on-1 Training */}
              <Card className="hover-gold-border program-card apple-hover">
                <CardHeader>
                  <CardTitle className="text-2xl">2-on-1 Training</CardTitle>
                  <div className="text-lg text-gray-600">From <span className="text-4xl font-bold text-brand-gold">$45</span>/player with packs</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-gray-600">Focused partner training with high reps and detailed feedback. 60 minutes per session.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm">12-Pack</span>
                      <span className="text-sm"><span className="font-bold text-brand-gold-accessible">$45/player</span> <span className="text-gray-400 line-through">$50</span></span>
                    </div>
                    <div className="text-xs text-green-700 font-semibold text-right">Save $60</div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm">8-Pack</span>
                      <span className="text-sm">$50/player</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-sm text-gray-500">Single Session</span>
                      <span className="text-sm text-gray-500">$50/player</span>
                    </div>
                  </div>
                  <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                    <Link href="/programs/two-on-one">View Plans</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Group & Community Section */}
          <div>
            <h2 className="text-2xl font-bold mb-2 scroll-reveal">Group Training & More</h2>
            <p className="text-gray-600 mb-6 scroll-reveal">Affordable options for teams, groups, and drop-in players.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {/* Group Sessions */}
              <Card className="hover-gold-border program-card apple-hover">
                <CardHeader>
                  <CardTitle className="text-2xl">Group Sessions</CardTitle>
                  <div className="text-lg text-gray-600">From <span className="text-4xl font-bold text-brand-gold">$25</span>/player</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">Larger groups mean lower per-player costs:</p>
                  <ul className="text-gray-600 space-y-1">
                    <li><span className="font-semibold">11+ players:</span> $25/each, 1 hour</li>
                    <li><span className="font-semibold">7-10 players:</span> $30/each, 1 hour</li>
                    <li><span className="font-semibold">3-6 players:</span> $40/each, 1 hour</li>
                  </ul>
                  <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                    <Link href="/contact">Book a Group</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* 4v4 Pickup Soccer */}
              <Card className="hover-gold-border program-card apple-hover">
                <CardHeader>
                  <CardTitle className="text-2xl">4v4 Pickup Soccer (18+)</CardTitle>
                  <div className="text-4xl font-bold text-brand-gold">$10<span className="text-lg text-gray-500">/session</span></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="font-semibold">Format:</p>
                    <p className="text-gray-600">Winner stays on, limited to 20 players</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold">Focus:</p>
                    <p className="text-gray-600">Competitive play, fitness, skill application</p>
                  </div>
                  <Button
                    asChild
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                  >
                    <Link href="https://book-ftylab.as.me/" target="_blank" rel="noopener noreferrer">
                      Book Now
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Field Rentals */}
              <Card className="hover-gold-border program-card apple-hover">
                <CardHeader>
                  <CardTitle className="text-2xl">Field Rentals</CardTitle>
                  <div className="text-lg text-gray-600">From <span className="text-4xl font-bold text-brand-gold">$150</span>/hour</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">Reserve the facility for team training, events, or private sessions. All equipment included.</p>
                  <div className="bg-gray-50 rounded-lg p-3 space-y-1 text-sm">
                    <div className="flex justify-between"><span className="font-semibold">3+ hours</span><span className="font-bold text-brand-gold-accessible">$150/hr</span></div>
                    <div className="flex justify-between"><span>Single hour</span><span>$200/hr</span></div>
                  </div>
                  <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                    <Link href="/contact">Reserve the Field</Link>
                  </Button>
                </CardContent>
              </Card>

            </div>
          </div>

          {/* Specialty Clinics */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold mb-8 text-center scroll-reveal">Specialty Clinics</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="hover-gold-border program-card apple-hover flex flex-col">
                <CardHeader>
                  <CardTitle className="text-2xl">Finishing Clinic</CardTitle>
                  <Badge variant="secondary">Ages 9–11</Badge>
                  <div className="text-4xl font-bold text-brand-gold">$30<span className="text-lg text-gray-500"> /session</span></div>
                </CardHeader>
                <CardContent className="space-y-4 flex flex-col flex-1">
                  <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold">Schedule:</p>
                      <p className="text-gray-600">Check booking for dates</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold">Group Size:</p>
                      <p className="text-gray-600">Limited to 12 players per session</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold">Focus:</p>
                      <p className="text-gray-600">Shooting technique, composure in front of goal, clinical decision making under pressure</p>
                    </div>
                  </div>
                  <p className="text-sm text-brand-gold font-medium">Limited spots -- clinics fill up fast</p>
                  <Button
                    asChild
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                  >
                    <a href="https://book-ftylab.as.me/" target="_blank" rel="noopener noreferrer">
                      Reserve Your Spot
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover-gold-border program-card apple-hover flex flex-col">
                <CardHeader>
                  <CardTitle className="text-2xl">Technical Session</CardTitle>
                  <Badge variant="secondary">Ages 9–11</Badge>
                  <div className="text-4xl font-bold text-brand-gold">$30<span className="text-lg text-gray-500"> /session</span></div>
                </CardHeader>
                <CardContent className="space-y-4 flex flex-col flex-1">
                  <div className="flex-1 space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold">Schedule:</p>
                      <p className="text-gray-600">Check booking for dates</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold">Group Size:</p>
                      <p className="text-gray-600">Max 12 players per session</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold">Focus:</p>
                      <p className="text-gray-600">Ball mastery, passing, and foundational skills</p>
                    </div>
                  </div>
                  <p className="text-sm text-brand-gold font-medium">Limited spots -- clinics fill up fast</p>
                  <Button
                    asChild
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                  >
                    <a href="https://book-ftylab.as.me/" target="_blank" rel="noopener noreferrer">
                      Book Now
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16 scroll-reveal">
            <h3 className="text-2xl font-bold mb-2">Not sure which program is right?</h3>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">Tell us about your player and we'll recommend the best path. Most families start with a 1-on-1 session to see immediate results.</p>
            <Button asChild size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
              <Link href="/contact">Get a Personalized Recommendation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Hours of Operation */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Hours of Operation</h2>
            <p className="text-xl text-gray-600">
              Plan your training schedule around our facility hours
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="hover-gold-border hours-card apple-hover">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Clock className="w-5 h-5 text-brand-gold" strokeWidth={1.5} />
                  <span>Hours of Operation</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-semibold">Monday:</span>
                    <span className="text-gray-600">7am-9pm</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-semibold">Tuesday:</span>
                    <span className="text-gray-600">7am-9pm</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-semibold">Wednesday:</span>
                    <span className="text-gray-600">7am-9pm</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-semibold">Thursday:</span>
                    <span className="text-gray-600">7am-9pm</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-semibold">Friday:</span>
                    <span className="text-gray-600">Private Sessions</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-semibold">Saturday:</span>
                    <span className="text-gray-600">Camps & Events</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-semibold">Sunday:</span>
                    <span className="text-gray-600">Camps & Events</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500 text-center">
                    * Private sessions available by appointment<br />
                    * Camp schedules vary seasonally
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our training programs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>What age groups do you train?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We welcome players aged 5-18, with programs designed for different skill levels and developmental stages. Our coaches adapt training methods to each age group's needs.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>What should players bring to training?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Players should bring soccer turf/flat shoes, shin guards, a water bottle, and appropriate athletic wear. We provide all training equipment including balls and cones.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>Not sure which program is right for you?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Start with a single session -- no pack commitment required. Experience the coaching firsthand, and if you love it, upgrade to a pack to save. You can also contact us anytime with questions about our approach.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>What if I miss a session?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Pack sessions do not expire, giving you flexibility to schedule around your calendar. We ask that you reschedule at least 24 hours in advance if you cannot make a session.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>What is your cancellation policy?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  All purchases are final once payment is processed. We encourage starting with a single session if you want to experience the training before committing to a pack. Pack sessions do not expire, so you can always use them at your own pace.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>What makes FTY LAB different?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our coaches are current and former professional players. We focus on small group sizes, technical development, and creating a positive learning environment for all skill levels.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Training?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Get training tips, exclusive drills, and updates on new programs
          </p>
          <NewsletterSignup substackUrl="ftylab" darkMode={true} />
        </div>
      </section>
    </div>
  );
}
