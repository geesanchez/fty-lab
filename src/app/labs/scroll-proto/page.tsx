'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ScrollAnimations from '@/components/ScrollAnimations';
import { disableAnimations, enableAnimations } from '@/lib/animation-utils';

export default function ScrollPrototype() {
  const heroRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen">
      <ScrollAnimations />
      
      {/* Test Controls */}
      <div className="fixed top-4 right-4 z-50 bg-white p-4 rounded-lg shadow-lg">
        <h3 className="font-bold mb-2">Animation Controls</h3>
        <div className="space-y-2">
          <Button onClick={disableAnimations} size="sm" variant="outline">
            Disable Animations
          </Button>
          <Button onClick={enableAnimations} size="sm" variant="outline">
            Enable Animations
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="bg-brand-black text-white px-4 min-h-screen flex items-center">
        <div className="container mx-auto text-center">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold leading-tight hero-text">
              Apple-Style<br />
              <span className="text-brand-gold">Scroll Animations</span>
            </h1>
            <p className="text-xl text-gray-300 hero-text max-w-2xl mx-auto">
              Experience the smooth, elegant animations inspired by Apple's design philosophy
            </p>
            <div className="flex gap-4 justify-center hero-text">
              <Button size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-brand-gold text-brand-gold">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Animation Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the power of scroll-driven animations and GSAP ScrollTrigger
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <CardTitle>Scroll-Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  CSS scroll-driven animations with progressive enhancement and fallbacks
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <CardTitle>GSAP ScrollTrigger</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Advanced pinning, scrubbing, and timeline control for complex animations
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">♿</span>
                </div>
                <CardTitle>Accessible</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Respects reduced motion preferences and provides fallbacks for all users
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section ref={programsRef} className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto programs-content">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Performance Optimized</h2>
            <p className="text-xl text-gray-600">
              Built for 60fps animations with GPU acceleration and minimal layout thrashing
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 hover:border-brand-gold transition-colors program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl">CSS Animations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Transform and opacity only for optimal performance</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  <li>• GPU-accelerated transforms</li>
                  <li>• No layout thrashing</li>
                  <li>• Progressive enhancement</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-brand-gold bg-brand-black text-white hover:border-brand-gold/80 transition-colors relative program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl text-white">GSAP ScrollTrigger</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">Advanced scroll control with pinning and scrubbing</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                  <li>• Pinned sections</li>
                  <li>• Scrubbed media</li>
                  <li>• Timeline control</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Testimonials</h2>
            <p className="text-xl text-gray-600">
              See what developers say about these animations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 testimonial-card apple-hover">
              <CardHeader>
                <CardTitle className="text-lg">Smooth Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "The animations are buttery smooth and don't impact performance at all."
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 testimonial-card apple-hover">
              <CardHeader>
                <CardTitle className="text-lg">Apple-like Feel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "Finally achieved that signature Apple website feel with these animations."
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 testimonial-card apple-hover">
              <CardHeader>
                <CardTitle className="text-lg">Accessible Design</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "Love how it respects user preferences and provides proper fallbacks."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center scroll-reveal">
          <h2 className="text-3xl font-bold mb-4">Ready to Implement?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Add these Apple-style animations to your website today
          </p>
          <div className="max-w-md mx-auto flex space-x-4 scroll-reveal">
            <Button size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black">
              View Documentation
            </Button>
          </div>
          {/* Progress indicator */}
          <div className="w-full max-w-md mx-auto mt-4 bg-gray-700 rounded-full h-1">
            <div className="progress-bar bg-brand-gold h-1 rounded-full"></div>
          </div>
        </div>
      </section>
    </div>
  );
} 