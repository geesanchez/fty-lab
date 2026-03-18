'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useRef, useState } from 'react';
import { Turnstile } from 'react-turnstile';
import ScrollAnimations from '@/components/ScrollAnimations';
import { MapPin, Phone, Mail, Smartphone } from 'lucide-react';
import NewsletterSignup from '@/components/NewsletterSignup';

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || '';

export default function Contact() {
  const heroRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <ScrollAnimations 
        heroRef={heroRef}
        contactRef={contactRef}
        mapRef={mapRef}
        faqRef={faqRef}
      />
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[50vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 hero-gradient">
          <div className="absolute top-20 left-20 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto text-center relative z-10 py-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 hero-text text-black">Let's Get Your Player Started</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto hero-text leading-relaxed">
            Tell us about your child and their goals. We'll recommend the right program and get them on the schedule. Most inquiries answered within a few hours.
          </p>
        </div>
        
        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20 fill-white">
            <path d="M0,60 C240,20 720,20 1440,100 L1440,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section ref={contactRef} className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="space-y-8">
              <div className="scroll-reveal">
                <h2 className="text-3xl font-bold mb-4">Send Us a Message</h2>
                <p className="text-gray-600">
                  Tell us your child's age, experience level, and what you're looking for. We'll recommend the best program and help you book. We respond within a few hours during business days.
                </p>
              </div>

              <Card className="hover-gold-border contact-form-card apple-hover">
                <CardHeader>
                  <CardTitle>Contact Form</CardTitle>
                  <CardDescription>
                    We'll respond to your inquiry as soon as possible
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formStatus === 'success' ? (
                    <div className="text-center py-8" role="status" aria-live="polite">
                      <div className="w-16 h-16 bg-green-50 rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-green-600 mb-2">Message Sent!</h3>
                      <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                      <Button
                        onClick={() => setFormStatus('idle')}
                        variant="outline"
                        className="mt-4"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form
                      action={FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : '#'}
                      method="POST"
                      className="space-y-6"
                      onSubmit={async (e) => {
                        if (!FORMSPREE_ID) {
                          e.preventDefault();
                          window.location.href = `mailto:ftylab831@gmail.com?subject=${encodeURIComponent((e.currentTarget.elements.namedItem('subject') as HTMLInputElement)?.value || 'Contact Form')}&body=${encodeURIComponent((e.currentTarget.elements.namedItem('message') as HTMLTextAreaElement)?.value || '')}`;
                          return;
                        }
                        e.preventDefault();
                        setFormStatus('submitting');
                        try {
                          const formData = new FormData(e.currentTarget);
                          formData.append('cf-turnstile-response', turnstileToken || '');
                          const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                            method: 'POST',
                            body: formData,
                            headers: { 'Accept': 'application/json' }
                          });
                          if (response.ok) {
                            setFormStatus('success');
                          } else {
                            setFormStatus('error');
                          }
                        } catch {
                          setFormStatus('error');
                        }
                      }}
                    >
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            placeholder="Enter your first name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            placeholder="Enter your last name"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="playerAge">Player Age (if applicable)</Label>
                        <Input
                          id="playerAge"
                          name="playerAge"
                          type="number"
                          placeholder="Enter player's age"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          name="subject"
                          placeholder="What is your inquiry about?"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell us more about your inquiry, goals, or questions..."
                          rows={5}
                          required
                        />
                      </div>

                      {formStatus === 'error' && (
                        <p className="text-red-600 text-sm text-center">
                          Something went wrong. Please try again or email us directly at ftylab831@gmail.com
                        </p>
                      )}

                      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
                        <Turnstile
                          sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                          onVerify={(token: string) => setTurnstileToken(token)}
                          onExpire={() => setTurnstileToken(null)}
                        />
                      )}

                      <Button
                        type="submit"
                        disabled={formStatus === 'submitting' || (!!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken)}
                        className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                      >
                        {formStatus === 'submitting' ? (
                          <span className="inline-flex items-center gap-2">
                            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending...
                          </span>
                        ) : 'Send Message'}
                      </Button>

                      <p className="text-sm text-gray-500 text-center">
                        We typically respond within a few hours during business days
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="scroll-reveal">
                <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                <p className="text-gray-600">
                  Visit our facility, give us a call, or send an email. We're here to help you achieve your soccer goals.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <Card className="hover-gold-border contact-detail-card apple-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-brand-gold" strokeWidth={1.5} aria-hidden="true" />
                      <span>Location</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="font-semibold">121A Hall Rd</p>
                      <p className="text-gray-600">Watsonville, CA 95076</p>
                      <p className="text-sm text-gray-500">
                        Professional indoor soccer training facility with ample parking
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-gold-border contact-detail-card apple-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Phone className="w-5 h-5 text-brand-gold" strokeWidth={1.5} aria-hidden="true" />
                      <span>Phone</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="font-semibold text-xl">(831) 359-1586</p>
                      <p className="text-sm text-gray-500">
                        Call or text for quick questions and program information
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-gold-border contact-detail-card apple-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Mail className="w-5 h-5 text-brand-gold" strokeWidth={1.5} aria-hidden="true" />
                      <span>Email</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="font-semibold">ftylab831@gmail.com</p>
                      <p className="text-sm text-gray-500">
                        For detailed inquiries, program registration, and partnership opportunities
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-gold-border contact-detail-card apple-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Smartphone className="w-5 h-5 text-brand-gold" strokeWidth={1.5} aria-hidden="true" />
                      <span>Social Media</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <a
                        href="https://instagram.com/fty.lab"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="FTY LAB on Instagram (opens in new window)"
                        className="font-semibold text-brand-gold-accessible hover:underline inline-flex items-center gap-1"
                      >
                        @fty.lab
                        <span aria-hidden="true" className="text-xs">↗</span>
                      </a>
                      <p className="text-sm text-gray-500">
                        Follow us for training videos, player highlights, and facility updates
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section ref={mapRef} className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-3xl font-bold mb-4">Find Our Facility</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Watsonville with easy access and plenty of parking
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Google Map Embed */}
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video">
                    <iframe
                      src="https://www.google.com/maps?q=121A+Hall+Rd,+Watsonville,+CA+95076&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="FTY LAB Location"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="hover-gold-border map-info-card apple-hover">
                <CardHeader>
                  <CardTitle>Directions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-semibold">121A Hall Rd, Watsonville, CA 95076</p>
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=121A+Hall+Rd,+Watsonville,+CA+95076"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand-gold-accessible hover:underline text-sm font-medium mt-2"
                    >
                      Get Directions on Google Maps
                      <span aria-hidden="true" className="text-xs">↗</span>
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold">Parking:</p>
                    <p className="text-sm text-gray-600">Free parking available in front of the facility and adjacent lot.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-3xl font-bold mb-4">Quick Questions</h2>
            <p className="text-xl text-gray-600">
              Common questions about visiting our facility
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover-gold-border contact-faq-card apple-hover">
              <CardHeader>
                <CardTitle>Do I need to schedule a visit?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  While training sessions require booking, you're welcome to visit during our open hours to tour the facility and speak with our staff.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border contact-faq-card apple-hover">
              <CardHeader>
                <CardTitle>Is there parking available?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Yes, we have ample free parking right in front of our facility and in the adjacent parking lot.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border contact-faq-card apple-hover">
              <CardHeader>
                <CardTitle>Can parents watch training sessions?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Absolutely! We have a comfortable viewing area where parents can watch their children train.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border contact-faq-card apple-hover">
              <CardHeader>
                <CardTitle>What should I bring to my first session?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Bring soccer turf/flat shoes, shin guards, a water bottle, and comfortable athletic wear. We provide all training equipment including balls, cones, and other training materials.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Don't Miss Out</h2>
          <p className="text-xl mb-8 text-gray-300">
            Stay updated with training tips, event announcements, and exclusive content
          </p>
          <NewsletterSignup substackUrl="ftylab" darkMode={true} />
        </div>
      </section>
    </div>
  );
}
