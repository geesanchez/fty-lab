'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import ScrollAnimations from '@/components/ScrollAnimations';
import NewsletterSignup from '@/components/NewsletterSignup';

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const v = mobileVideoRef.current;
    if (!v) return;
    const tryPlay = async () => {
      try {
        await v.play();
      } catch {}
    };
    tryPlay();
  }, []);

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
       <section ref={heroRef} className="bg-brand-black text-white px-4 pt-4 lg:pt-0">
                 <div className="container mx-auto">
           
           {/* Mobile: Apple-style Scroll Overlay Effect - Hero Only */}
           <div className="lg:hidden relative">
             {/* Mobile Video Background - Contained to Hero */}
             <div className="relative h-screen overflow-hidden">
               {/* Animated gradient mesh */}
               <div className="hero-mesh"></div>
               <video
                 ref={mobileVideoRef}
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
                   <h1 className="font-display text-5xl md:text-6xl leading-none hero-text text-white hero-reveal hero-reveal-1">
                     <span className="block">TRAIN LIKE A PRO</span>
                     <span className="text-brand-gold text-glow accent-line">WITH A PRO</span>
                   </h1>
                   <p className="text-lg md:text-xl text-gray-300 max-w-sm mx-auto hero-text hero-reveal hero-reveal-2">
                     Elite soccer training facility in Watsonville, CA
                   </p>
                 </div>

                 <div className="flex flex-col gap-4 max-w-sm mx-auto hero-text hero-reveal hero-reveal-3">
                   <Button
                     asChild
                     size="lg"
                     className="hero-btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                   >
                      <Link href="/contact">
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

                 {/* Mobile Stats with hover glow */}
                 <div className="grid grid-cols-3 gap-4 pt-8 max-w-sm mx-auto hero-text hero-reveal hero-reveal-4">
                   <div className="stat-card text-center">
                     <div className="stat-value text-lg font-bold text-brand-gold">Year-Round</div>
                     <div className="text-xs text-gray-300 mt-1">Training</div>
                   </div>
                   <div className="stat-card text-center">
                     <div className="stat-value text-lg font-bold text-brand-gold">5-18</div>
                     <div className="text-xs text-gray-300 mt-1">Age Groups</div>
                   </div>
                   <div className="stat-card text-center">
                     <div className="stat-value text-lg font-bold text-brand-gold">Pro</div>
                     <div className="text-xs text-gray-300 mt-1">Level Coaching</div>
                   </div>
                 </div>
               </div>
             </div>
           </div>

           {/* Desktop: Two Column Grid */}
           <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[90vh] relative">
             {/* Geometric accent shapes */}
             <div className="hero-geometric hero-geometric-1"></div>
             <div className="hero-geometric hero-geometric-2"></div>

             {/* Desktop Left Column - Text Content */}
             <div className="space-y-8 py-24 relative z-10">
               <div className="space-y-6">
                 <h1 className="font-display text-7xl xl:text-8xl leading-none hero-text hero-reveal hero-reveal-1">
                   <span className="block text-white">TRAIN LIKE A PRO</span>
                   <span className="text-brand-gold text-glow accent-line">WITH A PRO</span>
                 </h1>
                 <p className="text-xl lg:text-2xl text-gray-300 hero-text hero-reveal hero-reveal-2 max-w-lg">
                   Elite soccer training facility in Watsonville, CA
                 </p>
               </div>
               
               <div className="flex gap-4 hero-text hero-reveal hero-reveal-3">
                 <Button
                   asChild
                   size="lg"
                   className="hero-btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                 >
                    <Link href="/contact">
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

               {/* Desktop Stats with hover glow */}
               <div className="grid grid-cols-3 gap-4 pt-8 hero-text hero-reveal hero-reveal-4">
                 <div className="stat-card">
                   <div className="stat-value text-3xl font-bold text-brand-gold">Year-Round</div>
                   <div className="text-sm text-gray-300 mt-1">Training</div>
                 </div>
                 <div className="stat-card">
                   <div className="stat-value text-3xl font-bold text-brand-gold">5-18</div>
                   <div className="text-sm text-gray-300 mt-1">Age Groups</div>
                 </div>
                 <div className="stat-card">
                   <div className="stat-value text-3xl font-bold text-brand-gold">Pro</div>
                   <div className="text-sm text-gray-300 mt-1">Level Coaching</div>
                 </div>
               </div>
             </div>

             {/* Desktop Right Column - Cinematic Video */}
             <div className="relative w-full h-full">
               {/* Animated gradient mesh */}
               <div className="hero-mesh"></div>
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
      <section ref={featuresRef} className="py-20 px-4 section-gradient">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Why choose FTY LAB?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide elite-level training that develops technical skills, tactical understanding, and mental toughness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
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

            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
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

            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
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

            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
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
            <h2 className="text-4xl font-bold mb-4">Most Popular Programs</h2>
            <p className="text-xl text-gray-600">
              Personalized training to elevate your game
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover-gold-border program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl">1-on-1 Training</CardTitle>
                <div className="text-3xl font-bold text-brand-gold">$100<span className="text-lg text-gray-500"> /session</span></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Private training with maximum reps and fully customized coaching</p>
                <p className="text-sm text-gray-500">Packs available from $75/session</p>
                <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                  <Link href="/contact">Get Started</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-gold-border program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl">2-on-1 Training</CardTitle>
                <div className="text-3xl font-bold text-brand-gold">$50<span className="text-lg text-gray-500"> /player</span></div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Partner training with high reps and detailed feedback</p>
                <p className="text-sm text-gray-500">8-Pack $400 ($50/ea) | 12-Pack $540 ($45/ea)</p>
                <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                  <Link href="/contact">Get Started</Link>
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
            <Card className="hover-gold-border testimonial-card apple-hover">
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

            <Card className="hover-gold-border testimonial-card apple-hover">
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

            <Card className="hover-gold-border testimonial-card apple-hover">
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
          <div className="scroll-reveal">
            <NewsletterSignup substackUrl="sanchez27gs" darkMode={true} />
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
