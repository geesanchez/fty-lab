'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useRef } from 'react';
import ScrollAnimations from '@/components/ScrollAnimations';
import NewsletterSignup from '@/components/NewsletterSignup';

export default function Programs() {
  const heroRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen">
      <ScrollAnimations 
        heroRef={heroRef}
        programsRef={programsRef}
        faqRef={faqRef}
        ctaRef={ctaRef}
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
            Choose the program that fits your schedule, skill level, and goals. All programs focus on technical development and tactical understanding.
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Monthly Training */}
            <Card className="hover-gold-border program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-2xl">Monthly Training Membership</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$180<span className="text-lg text-gray-500">/month</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Tuesdays & Thursdays 7-8 PM</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Sessions:</p>
                  <p className="text-gray-600">8 sessions per month</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">15-20 people</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Technical skills, ball control, passing, shooting</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* 3-Month Package */}
            <Card className="hover-gold-border-special bg-brand-black text-white relative program-card apple-hover">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-brand-gold text-brand-black">
                Best Value - Save $180!
              </Badge>
              <CardHeader>
                <CardTitle className="text-2xl text-white">3-Month Training Package</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$540<span className="text-lg text-gray-300"> (Get 1 FREE!)</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold text-white">Schedule:</p>
                  <p className="text-gray-300">Tuesdays & Thursdays 7-8 PM</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white">Sessions:</p>
                  <p className="text-gray-300">32 sessions total (4 months of training)</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white">Group Size:</p>
                  <p className="text-gray-300">15-20 people</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white">Focus:</p>
                  <p className="text-gray-300">Progressive skill development, tactical awareness</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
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
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Monday nights 8-10 PM</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Format:</p>
                  <p className="text-gray-600">Winner stays on format</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">Limited to 20 players</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Competitive play, fitness, skill application</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>



            {/* Private Training 1-on-1 */}
            <Card className="hover-gold-border program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-2xl">Private Training (1-on-1)</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$100<span className="text-lg text-gray-500">/session</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Flexible scheduling</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Duration:</p>
                  <p className="text-gray-600">60 minutes per session</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">1-on-1 personalized training</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Customized programs, specific skill development</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Private Training Small Groups */}
            <Card className="hover-gold-border program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-2xl">Private Training (Small Groups)</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$40<span className="text-lg text-gray-500">/player</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Flexible scheduling</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Duration:</p>
                  <p className="text-gray-600">60 minutes per session</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">2-3 players (private training)</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Team-specific training, position-specific skills</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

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
                  <span>🕒</span>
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
                <CardTitle>Can I try a session before committing?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We do not offer trial sessions. We recommend reviewing our program details and contacting us with any questions about our training methodology and approach.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>What if I miss a session?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Missed sessions are counted as used regardless of attendance. Players are responsible for attending their scheduled sessions.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border faq-card apple-hover">
              <CardHeader>
                <CardTitle>Do you offer refunds?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We do not offer refunds. All purchases are final once payment is processed.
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
      <section ref={ctaRef} className="py-16 px-4 bg-brand-black text-white -mx-4 mt-20">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Training?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Get training tips, exclusive drills, and updates on new programs
          </p>
          <NewsletterSignup substackUrl="sanchez27gs" darkMode={true} />
        </div>
      </section>
    </div>
  );
}
