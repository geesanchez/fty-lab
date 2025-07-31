'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import ScrollAnimations from '@/components/ScrollAnimations';

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen">
      <ScrollAnimations 
        heroRef={heroRef}
        featuresRef={featuresRef}
        programsRef={programsRef}
        testimonialsRef={testimonialsRef}
        ctaRef={ctaRef}
      />
             {/* Hero Section */}
       <section ref={heroRef} className="bg-brand-black text-white px-4">
                 <div className="container mx-auto">
           
           {/* Mobile: Apple-style Scroll Overlay Effect - Hero Only */}
           <div className="lg:hidden relative">
             {/* Mobile Video Background - Contained to Hero */}
             <div className="relative h-screen overflow-hidden">
               <video
                 autoPlay
                 loop
                 muted
                 playsInline
                 className="absolute inset-0 w-full h-full object-cover scale-110 animate-fade-in"
                 poster="/video-poster.jpg"
               >
                 <source src="/hero-video.mp4" type="video/mp4" />
                 <source src="/hero-video.webm" type="video/webm" />
               </video>
             </div>
             
             {/* Text Content - Half Overlays Video, Half Below */}
             <div className="relative -mt-[90vh] z-8">
               <div className="min-h-screen bg-gradient-to-t from-brand-black via-brand-black/95 via-30% to-transparent px-6 pt-[40vh] pb-12 text-center space-y-8">
                 <div className="space-y-6">
                   <h1 className="text-3xl md:text-3xl font-bold leading-tight hero-text text-white">
                     Train like a pro<br />
                     <span className="text-brand-gold">With a pro</span>
                   </h1>
                   <p className="text-lg md:text-xl text-gray-300 max-w-sm mx-auto hero-text">
                     Elite soccer training facility in Watsonville, CA
                   </p>
                 </div>
                 
                 <div className="flex flex-col gap-4 max-w-sm mx-auto hero-text">
                   <Button
                     asChild
                     size="lg"
                     className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                   >
                     <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                       Book Training
                     </Link>
                   </Button>
                   <Button
                     asChild
                     variant="outline"
                     size="lg"
                     className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                   >
                     <Link href="/programs">
                       View Programs
                     </Link>
                   </Button>
                 </div>

                 {/* Mobile Stats */}
                 <div className="grid grid-cols-3 gap-6 pt-8 max-w-sm mx-auto hero-text">
                   <div className="text-center">
                     <div className="text-lg font-bold text-brand-gold">Year-Round</div>
                     <div className="text-xs text-gray-300">Training</div>
                   </div>
                   <div className="text-center">
                     <div className="text-lg font-bold text-brand-gold">5-18</div>
                     <div className="text-xs text-gray-300">Age Groups</div>
                   </div>
                   <div className="text-center">
                     <div className="text-lg font-bold text-brand-gold">Pro</div>
                     <div className="text-xs text-gray-300">Level Coaching</div>
                   </div>
                 </div>
               </div>
             </div>
           </div>

           {/* Desktop: Two Column Grid */}
           <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[90vh]">
             
             {/* Desktop Left Column - Text Content */}
             <div className="space-y-8 py-24">
               <div className="space-y-6">
                 <h1 className="text-6xl xl:text-7xl font-bold leading-tight hero-text">
                   Train like a pro<br />
                   <span className="text-brand-gold">With a pro</span>
                 </h1>
                 <p className="text-xl lg:text-2xl text-gray-300 hero-text">
                   Elite soccer training facility in Watsonville, CA
                 </p>
               </div>
               
               <div className="flex gap-4 hero-text">
                 <Button
                   asChild
                   size="lg"
                   className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                 >
                   <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                     Book Training
                   </Link>
                 </Button>
                 <Button
                   asChild
                   variant="outline"
                   size="lg"
                   className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                 >
                   <Link href="/programs">
                     View Programs
                   </Link>
                 </Button>
               </div>

               {/* Desktop Stats */}
               <div className="grid grid-cols-3 gap-6 pt-8 hero-text">
                 <div className="text-left">
                   <div className="text-3xl font-bold text-brand-gold">Year-Round</div>
                   <div className="text-sm text-gray-300">Training</div>
                 </div>
                 <div className="text-left">
                   <div className="text-3xl font-bold text-brand-gold">5-18</div>
                   <div className="text-sm text-gray-300">Age Groups</div>
                 </div>
                 <div className="text-left">
                   <div className="text-3xl font-bold text-brand-gold">Pro</div>
                   <div className="text-sm text-gray-300">Level Coaching</div>
                 </div>
               </div>
             </div>

             {/* Desktop Right Column - Cinematic Video */}
             <div className="relative w-full h-full">
               <div className="absolute inset-0 w-full h-full">
                 <div className="relative w-full h-full overflow-hidden">
                   <video
                     autoPlay
                     loop
                     muted
                     playsInline
                     className="absolute inset-0 w-full h-full object-cover scale-[1.3] animate-fade-in"
                     poster="/video-poster.jpg"
                   >
                     <source src="/hero-video.mp4" type="video/mp4" />
                     <source src="/hero-video.webm" type="video/webm" />
                   </video>
                   
                   {/* Multi-layer sophisticated fade effect - Desktop only */}
                   <div className="absolute inset-0 pointer-events-none">
                     {/* Top and bottom fade */}
                     <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent via-30% to-brand-black"></div>
                     
                     {/* Left edge fade for seamless blend */}
                     <div className="absolute inset-0 bg-gradient-to-r from-brand-black/60 via-transparent via-20% to-transparent"></div>
                     
                     {/* Subtle vignette for cinematic effect */}
                     <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent via-60% to-brand-black/30" 
                          style={{
                            background: 'radial-gradient(ellipse at center, transparent 30%, transparent 60%, rgba(0, 0, 0, 0.4) 100%)'
                          }}></div>
                   </div>
                 </div>
               </div>
             </div>

           </div>
           
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Why choose FTY LAB?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide elite-level training that develops technical skills, tactical understanding, and mental toughness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">⚽</span>
                </div>
                <CardTitle>Professional Coaching</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Learn from current and former professional players with years of elite experience
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👥</span>
                </div>
                <CardTitle>Small Group Training</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Maximum 10-15 players per session ensures personalized attention and rapid development
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <CardTitle>Technical Skills Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Emphasis on ball control, passing accuracy, shooting technique, and tactical awareness
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-brand-gold transition-colors feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <CardTitle>All Skill Levels</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Programs designed for ages 5-18, from beginners to advanced competitive players
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section ref={programsRef} className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto programs-content">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Our Training Programs</h2>
            <p className="text-xl text-gray-600">
              Choose the program that fits your schedule and goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-brand-gold transition-colors program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl">Monthly Training</CardTitle>
                <div className="text-3xl font-bold text-brand-gold">$180<span className="text-lg text-gray-500">/month</span></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">8 sessions per month</p>
                <p className="text-gray-600">Tuesdays & Thursdays 7-8 PM</p>
                <p className="text-gray-600">Limited to 8 players</p>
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

            <Card className="border-2 border-brand-gold bg-brand-black text-white hover:border-brand-gold/80 transition-colors relative program-card apple-hover">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-brand-gold text-brand-black">
                Best Value - Save $180!
              </Badge>
              <CardHeader>
                <CardTitle className="text-xl text-white">3-Month Package</CardTitle>
                <div className="text-3xl font-bold text-brand-gold">$540<span className="text-lg text-gray-300"> (Get 1 FREE!)</span></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-300">32 sessions total</p>
                <p className="text-gray-300">Tuesdays & Thursdays 7-8 PM</p>
                <p className="text-gray-300">Limited to 15 players</p>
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

            <Card className="border-2 hover:border-brand-gold transition-colors program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl">Private Training</CardTitle>
                <div className="text-3xl font-bold text-brand-gold">$100<span className="text-lg text-gray-500">/session</span></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">1-on-1 personalized training</p>
                <p className="text-gray-600">Customized programs</p>
                <p className="text-gray-600">Flexible scheduling</p>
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

          <div className="text-center mt-12 scroll-reveal">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black"
            >
              <Link href="/programs">
                View All Programs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">What Players & Parents Say</h2>
            <p className="text-xl text-gray-600">
              Real feedback from our FTY LAB family
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 testimonial-card apple-hover">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                    <span className="font-bold text-brand-black">JS</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">John Smith</CardTitle>
                    <CardDescription>Parent of 12-year-old player</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "My son's ball control and confidence have improved dramatically since joining FTY LAB. The coaches really know how to develop young talent."
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 testimonial-card apple-hover">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                    <span className="font-bold text-brand-black">MR</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Maria Rodriguez</CardTitle>
                    <CardDescription>16-year-old player</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "Training at FTY LAB has taken my game to the next level. The technical drills and tactical training are exactly what I needed for high school soccer."
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 testimonial-card apple-hover">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                    <span className="font-bold text-brand-black">DW</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">David Wilson</CardTitle>
                    <CardDescription>Parent of 8-year-old player</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "The small group sizes mean my daughter gets individual attention. She looks forward to every training session and has made great friends too."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>



      {/* Newsletter CTA */}
      <section ref={ctaRef} className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center scroll-reveal">
          <h2 className="text-3xl font-bold mb-4">Stay in the Game</h2>
          <p className="text-xl mb-8 text-gray-300">
            Get training tips, exclusive drills, and event updates delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex space-x-4 scroll-reveal">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
            <Button className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
              Subscribe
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
