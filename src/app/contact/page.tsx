'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useRef, useState } from 'react';
import ScrollAnimations from '@/components/ScrollAnimations';
import NewsletterSignup from '@/components/NewsletterSignup';

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || '';

export default function Contact() {
  const heroRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  return (
    <div className="min-h-screen">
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
          <h1 className="text-5xl md:text-6xl font-bold mb-6 hero-text text-black">Contact Us</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto hero-text leading-relaxed">
            Ready to start your soccer journey? Get in touch with us today to learn more about our programs.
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
                  Have questions about our programs? Fill out the form below and we'll get back to you within 24 hours.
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
                    <div className="text-center py-8">
                      <div className="text-4xl mb-4">✓</div>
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
                          const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                            method: 'POST',
                            body: new FormData(e.currentTarget),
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

                      <Button
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                      >
                        {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                      </Button>

                      <p className="text-sm text-gray-500 text-center">
                        We'll respond within 24 hours during business days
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
                      <span>📍</span>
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
                      <span>📞</span>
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
                      <span>✉️</span>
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
                      <span>📱</span>
                      <span>Social Media</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <a
                        href="https://instagram.com/ftylab831"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-gold hover:underline"
                      >
                        @ftylab831
                      </a>
                      <p className="text-sm text-gray-500">
                        Follow us for training videos, player highlights, and facility updates
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>



              {/* Quick Booking */}
              <Card className="hover-gold-border contact-detail-card apple-hover" style={{borderColor: 'hsl(var(--brand-gold))'}}>
                <CardHeader>
                  <CardTitle className="text-brand-gold">Ready to Start Training?</CardTitle>
                  <CardDescription>
                    Book your first session or schedule a facility tour
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    asChild
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                  >
                    <a href="https://book-ftylab.as.me/" target="_blank" rel="noopener noreferrer">
                      Book Training Session
                    </a>
                  </Button>
                  <p className="text-sm text-gray-500 text-center">
                    Ready to start your soccer journey!
                  </p>
                </CardContent>
              </Card>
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
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3179.123456789!2d-121.7569456!3d36.9101479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s121A+Hall+Rd%2C+Watsonville%2C+CA+95076!5e0!3m2!1sen!2sus!4v1234567890"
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
                    <p className="font-semibold">From Highway 1 (North):</p>
                    <p className="text-sm text-gray-600">Take Main St exit, turn left on Hall Rd. We're on the right side.</p>
                  </div>
                  <div>
                    <p className="font-semibold">From Highway 1 (South):</p>
                    <p className="text-sm text-gray-600">Take Main St exit, turn right on Hall Rd. We're on the right side.</p>
                  </div>
                  <div>
                    <p className="font-semibold">Parking:</p>
                    <p className="text-sm text-gray-600">Free parking available in front of the facility and adjacent lot.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-gold-border map-info-card apple-hover">
                <CardHeader>
                  <CardTitle>Nearby Landmarks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span className="text-sm">Watsonville Community Hospital (0.5 mi)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span className="text-sm">Target Watsonville (0.8 mi)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span className="text-sm">Watsonville High School (1.2 mi)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span className="text-sm">Downtown Watsonville (1.5 mi)</span>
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
          <NewsletterSignup substackUrl="sanchez27gs" darkMode={true} />
        </div>
      </section>
    </div>
  );
}
