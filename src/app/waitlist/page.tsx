'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { Turnstile } from 'react-turnstile';
import { Check } from 'lucide-react';

const FORMSPREE_WAITLIST_ID = process.env.NEXT_PUBLIC_FORMSPREE_WAITLIST_ID || '';

export default function WaitlistPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 hero-gradient">
          <div className="absolute top-20 left-20 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto text-center relative z-10 py-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-black">Join the Waitlist</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our most popular time slots are currently full. Join the waitlist to be the first to know when a spot opens -- families on the waitlist get priority access before we open new sessions to the public.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20 fill-white">
            <path d="M0,60 C240,20 720,20 1440,100 L1440,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* Waitlist Form */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-lg">
          <Card className="hover-gold-border apple-hover">
            <CardHeader>
              <CardTitle>Waitlist Form</CardTitle>
              <CardDescription>
                Fill out the form below and we'll contact you when a spot becomes available
              </CardDescription>
            </CardHeader>
            <CardContent>
              {formStatus === 'success' ? (
                <div className="text-center py-8" role="status" aria-live="polite">
                  <div className="w-16 h-16 bg-green-50 rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-green-600 mb-2">You're on the List!</h3>
                  <p className="text-gray-600">We'll reach out as soon as a spot opens up.</p>
                  <Button
                    onClick={() => setFormStatus('idle')}
                    variant="outline"
                    className="mt-4"
                  >
                    Submit Another Entry
                  </Button>
                </div>
              ) : (
                <form
                  className="space-y-6"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setFormStatus('submitting');
                    try {
                      const formData = new FormData(e.currentTarget);
                      formData.append('cf-turnstile-response', turnstileToken || '');
                      const response = await fetch(`https://formspree.io/f/${FORMSPREE_WAITLIST_ID}`, {
                        method: 'POST',
                        body: formData,
                        headers: { Accept: 'application/json' },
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
                  {/* Player Information */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Player Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="playerFirstName">First Name *</Label>
                        <Input
                          id="playerFirstName"
                          name="playerFirstName"
                          placeholder="First name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="playerLastName">Last Name *</Label>
                        <Input
                          id="playerLastName"
                          name="playerLastName"
                          placeholder="Last name"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="playerAge">Player Age *</Label>
                      <Input
                        id="playerAge"
                        name="playerAge"
                        type="number"
                        min="3"
                        max="99"
                        placeholder="Enter player's age"
                        required
                      />
                    </div>
                  </div>

                  {/* Parent / Guardian Information */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Parent / Guardian</h3>
                    <div className="space-y-2">
                      <Label htmlFor="guardianName">Full Name *</Label>
                      <Input
                        id="guardianName"
                        name="guardianName"
                        placeholder="Parent or guardian's full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter email address"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="program">Program of Interest *</Label>
                    <select
                      id="program"
                      name="program"
                      required
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      defaultValue=""
                    >
                      <option value="" disabled>Select a program</option>
                      <option value="1-on-1 Training">1-on-1 Training</option>
                      <option value="2-on-1 Training">2-on-1 Training</option>
                      <option value="Group Training">Group Training</option>
                      <option value="Pick-up Games">Pick-up Games</option>
                      <option value="Field Rental">Field Rental</option>
                    </select>
                  </div>

                  {formStatus === 'error' && (
                    <p className="text-red-600 text-sm text-center">
                      Something went wrong. Please try again or email us directly at ftylab831@gmail.com
                    </p>
                  )}

                  {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileError && (
                    <Turnstile
                      sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                      onVerify={(token: string) => setTurnstileToken(token)}
                      onExpire={() => setTurnstileToken(null)}
                      onError={() => setTurnstileError(true)}
                      onTimeout={() => setTurnstileError(true)}
                    />
                  )}

                  <Button
                    type="submit"
                    disabled={formStatus === 'submitting' || (!!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken && !turnstileError)}
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                  >
                    {formStatus === 'submitting' ? 'Submitting...' : 'Join Waitlist'}
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    We'll contact you as soon as a spot becomes available.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
