'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Users, Target, Trophy } from 'lucide-react';

function SoccerBall({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  );
}

const ScrollAnimations = dynamic(() => import('@/components/ScrollAnimations'), { ssr: false });
import NewsletterSignup from '@/components/NewsletterSignup';

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);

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
    <div className="min-h-screen bg-white">
      <ScrollAnimations
        heroRef={heroRef}
        featuresRef={featuresRef}
        programsRef={programsRef}
        testimonialsRef={testimonialsRef}
      />
             {/* Hero Section */}
       <section ref={heroRef} className="bg-brand-black text-white px-4 pt-4 lg:pt-0">
                 <div className="container mx-auto">
           
           {/* Mobile: Apple-style Scroll Overlay Effect - Hero Only */}
           <div className="lg:hidden relative">
             {/* Mobile Video Background - Contained to Hero */}
             <div className="relative h-[100dvh] overflow-hidden">
               {/* Animated gradient mesh */}
               <div className="hero-mesh"></div>
               <video
                 ref={mobileVideoRef}
                 autoPlay
                 loop
                 muted
                 playsInline
                 preload="metadata"
                 className="absolute inset-0 w-full h-full object-cover scale-110 animate-fade-in"
                 poster="/video-poster.jpg"
               >
                 <source src="/hero-video.mp4" type="video/mp4" />
                 <source src="/hero-video.webm" type="video/webm" />
               </video>
             </div>

             {/* Text Content - Half Overlays Video, Half Below */}
             <div className="relative -mt-[90dvh] z-8">
               <div className="min-h-[100dvh] bg-gradient-to-t from-brand-black via-brand-black/95 via-30% to-transparent px-6 pt-[40vh] pb-12 text-center space-y-8">
                 <div className="space-y-6">
                   <h1 className="font-display text-5xl md:text-6xl leading-none hero-text text-white hero-reveal hero-reveal-1">
                     <span className="block">TRAIN LIKE A PRO</span>
                     <span className="text-brand-gold text-glow accent-line">WITH A PRO</span>
                   </h1>
                   <p className="text-lg md:text-xl text-gray-300 max-w-sm mx-auto hero-text hero-reveal hero-reveal-2">
                     Where Watsonville's next generation develops the skills, confidence, and game IQ to stand out on any field.
                   </p>
                 </div>

                 <div className="flex flex-col gap-4 max-w-sm mx-auto hero-text hero-reveal hero-reveal-3">
                   <Button
                     asChild
                     size="lg"
                     className="hero-btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                   >
                      <Link href="/contact">
                       Book a Session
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
                     <div className="stat-value text-lg font-bold text-brand-gold">200+</div>
                     <div className="text-xs text-gray-300 mt-1">Players Trained</div>
                   </div>
                   <div className="stat-card text-center">
                     <div className="stat-value text-lg font-bold text-brand-gold">4</div>
                     <div className="text-xs text-gray-300 mt-1">Pro Coaches</div>
                   </div>
                   <div className="stat-card text-center">
                     <div className="stat-value text-lg font-bold text-brand-gold">Ages 5-18</div>
                     <div className="text-xs text-gray-300 mt-1">All Levels</div>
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
                   Where Watsonville's next generation develops the skills, confidence, and game IQ to stand out on any field.
                 </p>
               </div>
               
               <div className="flex gap-4 hero-text hero-reveal hero-reveal-3">
                 <Button
                   asChild
                   size="lg"
                   className="hero-btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-300"
                 >
                    <Link href="/contact">
                     Book a Session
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
                   <div className="stat-value text-3xl font-bold text-brand-gold">200+</div>
                   <div className="text-sm text-gray-300 mt-1">Players Trained</div>
                 </div>
                 <div className="stat-card">
                   <div className="stat-value text-3xl font-bold text-brand-gold">4</div>
                   <div className="text-sm text-gray-300 mt-1">Pro Coaches</div>
                 </div>
                 <div className="stat-card">
                   <div className="stat-value text-3xl font-bold text-brand-gold">Ages 5-18</div>
                   <div className="text-sm text-gray-300 mt-1">All Levels</div>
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
                     preload="metadata"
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
            <h2 className="text-4xl font-bold mb-4">Why Parents Choose FTY LAB</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your child deserves more than generic drills. Our pro-level coaches deliver the focused, personalized training that builds real skills and lasting confidence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                  <SoccerBall className="w-7 h-7 text-brand-gold" />
                </div>
                <CardTitle>Real Pro Coaches</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Not just certified -- our coaches play professionally. Your child learns from athletes with international and USL Championship experience.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                  <Users className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
                </div>
                <CardTitle>Individual Attention</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  With small groups of 10-15 max, your child won't get lost in the crowd. Every player gets hands-on coaching and real-time feedback.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                  <Target className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
                </div>
                <CardTitle>Skills That Show on Game Day</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Ball control, first touch, shooting, and decision-making under pressure -- the skills that make coaches notice your child.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-gold-border feature-card apple-hover">
              <CardHeader>
                <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                  <Trophy className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
                </div>
                <CardTitle>Year-Round, Rain or Shine</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our climate-controlled indoor facility means your child never misses development time. Consistent training builds consistent players.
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
              Find the right fit for your player. Every session is designed to produce visible improvement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="relative hover-gold-border program-card apple-hover border-2 border-brand-gold">
              <div className="absolute -top-3 left-4 z-10">
                <span className="bg-brand-gold text-brand-black text-xs font-semibold px-3 py-1 rounded-md">Most Popular</span>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">1-on-1 Training</CardTitle>
                <div className="text-lg text-gray-600">From <span className="text-3xl font-bold text-brand-gold">$85</span>/session</div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Your child gets 100% of the coach's attention. Fully customized to their strengths and growth areas.</p>
                <p className="text-sm font-semibold text-green-700">Save up to $120 with training packs</p>
                <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                  <Link href="/programs/one-on-one">View Plans</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-gold-border program-card apple-hover">
              <CardHeader>
                <CardTitle className="text-xl">2-on-1 Training</CardTitle>
                <div className="text-lg text-gray-600">From <span className="text-3xl font-bold text-brand-gold">$45</span>/player</div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Train with a friend or sibling. Competitive drills, partner work, and detailed coaching at half the cost of private sessions.</p>
                <p className="text-sm font-semibold text-green-700">Save with packs — 12-Pack at $45/player</p>
                <Button asChild className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
                  <Link href="/programs/two-on-one">View Plans</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12 scroll-reveal">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-gold text-brand-gold-accessible hover:bg-brand-gold hover:text-brand-black"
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
            <h2 className="text-4xl font-bold mb-4">What Parents Are Saying</h2>
            <p className="text-xl text-gray-600">
              Don't take our word for it -- hear from families in the FTY LAB community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-gold-border testimonial-card apple-hover">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                    <span className="font-bold text-brand-black">RL</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">Rosa L.</CardTitle>
                    <CardDescription>Parent of 10-year-old player</CardDescription>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-2" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-brand-gold text-sm">&#9733;</span>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "After just 8 sessions, my son went from riding the bench to starting for his club team. Coach Walmer saw exactly what he needed to work on and built his confidence along with his skills. Worth every penny."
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
                    <CardTitle className="text-lg">Maria R.</CardTitle>
                    <CardDescription>Parent of 14 and 16-year-old players</CardDescription>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-2" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-brand-gold text-sm">&#9733;</span>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "Both my kids train here and the improvement is night and day. My daughter made the high school varsity team as a freshman. The coaches actually care about each player's growth -- it's not a factory."
                </p>
              </CardContent>
            </Card>

            <Card className="hover-gold-border testimonial-card apple-hover">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                    <span className="font-bold text-brand-black">JC</span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">James C.</CardTitle>
                    <CardDescription>Parent of 7-year-old player</CardDescription>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-2" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-brand-gold text-sm">&#9733;</span>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  "My son used to be afraid of the ball. Now he's the first one at practice and wants to play every day. The small groups mean he's never overlooked. FTY LAB turned a shy kid into a confident player."
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-10 scroll-reveal">
            <p className="text-gray-500 text-sm">
              Join 200+ families who trust FTY LAB for their child's soccer development
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Every Week Without Training Is a Week Behind</h2>
          <p className="text-xl mb-8 text-gray-300">
            The best time to start was last season. The next best time is now. Give your child the advantage of professional coaching before spots fill up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button
              asChild
              size="lg"
              className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold text-lg px-8"
            >
              <Link href="/contact">Book a Session Today</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black font-semibold text-lg px-8"
            >
              <Link href="/programs">See Programs & Pricing</Link>
            </Button>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <h3 className="text-lg font-semibold mb-3">Get Training Tips & Updates</h3>
            <NewsletterSignup substackUrl="ftylab" darkMode={true} />
          </div>
        </div>
      </section>
    </div>
  );
}
