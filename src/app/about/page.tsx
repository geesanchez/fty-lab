'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { Target, Handshake, TrendingUp, Trophy, GraduationCap, BarChart3, Sparkles } from 'lucide-react';

const ScrollAnimations = dynamic(() => import('@/components/ScrollAnimations'), { ssr: false });
import NewsletterSignup from '@/components/NewsletterSignup';

export default function About() {
  const heroRef = useRef<HTMLElement>(null);
  const missionRef = useRef<HTMLElement>(null);
  const coachesRef = useRef<HTMLElement>(null);
  const philosophyRef = useRef<HTMLElement>(null);
  const facilityRef = useRef<HTMLElement>(null);
  const whyChooseRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen bg-white">
      <ScrollAnimations 
        heroRef={heroRef}
        missionRef={missionRef}
        coachesRef={coachesRef}
        philosophyRef={philosophyRef}
        facilityRef={facilityRef}
        whyChooseRef={whyChooseRef}
      />
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[50vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 hero-gradient"></div>
        
        {/* Content */}
        <div className="container mx-auto text-center relative z-10 py-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 hero-text text-black">About FTY LAB</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto hero-text leading-relaxed">
            Founded by local athletes who believe every young player in Watsonville deserves access to the same quality coaching you'd find at a professional academy.
          </p>
        </div>
        
        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20 fill-white">
            <path d="M0,40 C480,120 960,120 1440,40 L1440,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* Our Mission */}
      <section ref={missionRef} className="py-20 px-4 section-gradient">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-600 mb-8">
                At FTY LAB, our mission is to provide elite-level soccer training that develops not just technical skills, but also tactical understanding, mental toughness, and a lifelong love for the game. We believe every player has the potential to improve, regardless of their starting level.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="value-card mission-card apple-hover">
                  <div className="w-12 h-12 border-2 border-brand-gold/30 rounded-xl flex items-center justify-center bg-brand-gold/5 mx-auto mb-3" aria-hidden="true">
                    <Target className="w-6 h-6 text-brand-gold" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Excellence</h3>
                  <p className="text-gray-600">Pursuing the highest standards in training and player development</p>
                </div>
                <div className="value-card mission-card apple-hover">
                  <div className="w-12 h-12 border-2 border-brand-gold/30 rounded-xl flex items-center justify-center bg-brand-gold/5 mx-auto mb-3" aria-hidden="true">
                    <Handshake className="w-6 h-6 text-brand-gold" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Community</h3>
                  <p className="text-gray-600">Building lasting relationships and supporting each player's journey</p>
                </div>
                <div className="value-card mission-card apple-hover">
                  <div className="w-12 h-12 border-2 border-brand-gold/30 rounded-xl flex items-center justify-center bg-brand-gold/5 mx-auto mb-3" aria-hidden="true">
                    <TrendingUp className="w-6 h-6 text-brand-gold" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Growth</h3>
                  <p className="text-gray-600">Continuous improvement for both players and coaches</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Coaches */}
      <section ref={coachesRef} className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Meet Our Elite Coaching Staff</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn from professional players and experienced coaches who bring international expertise and passion for developing the next generation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Coach Walmer Martinez */}
            <Card className="hover-gold-border coach-card apple-hover">
              <CardHeader>
                <div className="w-24 h-24 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-brand-black">WM</span>
                </div>
                <CardTitle className="text-xl text-center">Coach Walmer Martinez</CardTitle>
                <CardDescription className="text-center">International Player & Elite Coach</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-gray-600">
                    International player with 23 caps for El Salvador. Versatile winger and full-back with extensive professional experience.
                  </p>
                  <div className="space-y-1">
                    <p className="font-semibold">Professional Experience:</p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>83 games for Monterey Bay FC</li>
                      <li>19 games for Hartford Athletic</li>
                      <li>26 games for AV Alta FC (current)</li>
                    </ul>
                  </div>
                  <p className="text-gray-600 italic">
                    Brings World Cup qualifier and CONCACAF Gold Cup experience to develop tactical execution and mental resilience.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Coach Julio Varela */}
            <Card className="hover-gold-border coach-card apple-hover">
              <CardHeader>
                <div className="w-24 h-24 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-brand-black">JV</span>
                </div>
                <CardTitle className="text-xl text-center">Coach Julio Varela</CardTitle>
                <CardDescription className="text-center">MASL Professional & Futsal Expert</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-gray-600">
                    Elite MASL player since 2019 with 5 seasons in North America's top indoor soccer league.
                  </p>
                  <div className="space-y-1">
                    <p className="font-semibold">Career Highlights:</p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>73 regular-season games</li>
                      <li>35 goals and 25 assists</li>
                      <li>U.S. Men's Futsal National Team candidate</li>
                    </ul>
                  </div>
                  <p className="text-gray-600 italic">
                    Specializes in technical ability, awareness, and speed of play through indoor and futsal training.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Coach Adrian Rebollar */}
            <Card className="hover-gold-border coach-card apple-hover">
              <CardHeader>
                <div className="w-24 h-24 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-brand-black">AR</span>
                </div>
                <CardTitle className="text-xl text-center">Coach Adrian Rebollar</CardTitle>
                <CardDescription className="text-center">USL Professional & Monterey Bay FC Midfielder</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-gray-600">
                    American professional midfielder for Monterey Bay FC, known for his work rate, defensive presence, and timely attacking contributions. A Watsonville native, he joined the club in its inaugural 2022 season and has become a key figure in the midfield.
                  </p>
                  <div className="space-y-1">
                    <p className="font-semibold">Career Highlights:</p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>130 professional matches</li>
                      <li>4+ years as professional soccer player</li>
                      <li>18 goals/assists</li>
                      <li>2+ years coaching group/1-on-1 sessions</li>
                    </ul>
                  </div>
                  <p className="text-gray-600 italic">
                    Brings professional-level experience and a deep connection to the Watsonville community to develop the next generation of players.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Coach Gabriel Sanchez */}
            <Card className="hover-gold-border coach-card apple-hover">
              <CardHeader>
                <div className="w-24 h-24 bg-brand-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-brand-black">GS</span>
                </div>
                <CardTitle className="text-xl text-center">Coach Gabriel Sanchez</CardTitle>
                <CardDescription className="text-center">Youth Development & Tech Innovation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p className="text-gray-600">
                    Computer Science degree holder pursuing Master's in AI at Georgia Tech. Blends tech innovation with soccer expertise.
                  </p>
                  <div className="space-y-1">
                    <p className="font-semibold">Current Roles:</p>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                      <li>Program Coordinator at America SCORES</li>
                      <li>Youth coach (ages 7-13)</li>
                      <li>Active player with Inter SF</li>
                    </ul>
                  </div>
                  <p className="text-gray-600 italic">
                    Passionate about bridging technology and soccer to create engaging, effective training experiences that develop confident, skilled players.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Training Philosophy */}
      <section ref={philosophyRef} className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-6">Our Training Philosophy</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Technical Foundation First</h3>
              <p className="text-gray-600">
                We believe that technical skills are the foundation of all great soccer players. Our training emphasizes ball control, passing accuracy, first touch, and shooting technique. Every session includes dedicated technical work that challenges players to improve their relationship with the ball.
              </p>

              <h3 className="text-2xl font-bold">Small Group Excellence</h3>
              <p className="text-gray-600">
                With small group sizes (8-15 players), we ensure every player receives individual attention and personalized feedback. This allows our coaches to identify specific areas for improvement and tailor training to each player's needs.
              </p>

              <h3 className="text-2xl font-bold">Game Realistic Training</h3>
              <p className="text-gray-600">
                All our drills and exercises are designed to replicate game situations. We focus on decision-making under pressure, tactical awareness, and the ability to execute skills in competitive environments.
              </p>
            </div>

            <div className="space-y-6 philosophy-card apple-hover">
              <Card className="hover-gold-border" style={{borderColor: 'hsl(var(--brand-gold))'}}>
                <CardHeader>
                  <CardTitle className="text-brand-gold-accessible">Our Methodology</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-xs font-bold text-brand-black">1</div>
                    <div>
                      <p className="font-semibold">Technical Assessment</p>
                      <p className="text-sm text-gray-600">Individual skill evaluation and goal setting</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-xs font-bold text-brand-black">2</div>
                    <div>
                      <p className="font-semibold">Progressive Development</p>
                      <p className="text-sm text-gray-600">Systematic skill building from basics to advanced</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-xs font-bold text-brand-black">3</div>
                    <div>
                      <p className="font-semibold">Game Application</p>
                      <p className="text-sm text-gray-600">Practical application in competitive scenarios</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-xs font-bold text-brand-black">4</div>
                    <div>
                      <p className="font-semibold">Continuous Feedback</p>
                      <p className="text-sm text-gray-600">Regular assessment and adjustment of training plans</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Information */}
      <section ref={facilityRef} className="py-20 px-4 section-gradient">
        <div className="container mx-auto">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl font-bold mb-4">Our Facility</h2>
            <p className="text-xl text-gray-600">
              State-of-the-art indoor training facility designed for optimal player development
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Premium Training Environment</h3>
              <p className="text-gray-600">
                Located at 121A Hall Rd in Watsonville, our facility features professional-grade artificial turf, proper lighting, and climate control for year-round training. The space is designed specifically for technical skill development and small-sided games.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl font-bold text-brand-gold">5,000</div>
                  <div className="text-sm text-gray-600">sq ft facility</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl font-bold text-brand-gold">Year-Round</div>
                  <div className="text-sm text-gray-600">Indoor training</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl font-bold text-brand-gold">Pro-Grade</div>
                  <div className="text-sm text-gray-600">Artificial turf</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border">
                  <div className="text-2xl font-bold text-brand-gold">Full</div>
                  <div className="text-sm text-gray-600">Equipment setup</div>
                </div>
              </div>
            </div>

            <div className="space-y-4 facility-card apple-hover">
              <Card>
                <CardHeader>
                  <CardTitle>Facility Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Professional artificial turf surface</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Climate-controlled environment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Professional lighting system</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Complete equipment inventory</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Spectator viewing area</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Changing rooms and facilities</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-gold rounded-full"></div>
                    <span>Ample parking available</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose FTY LAB */}
      <section ref={whyChooseRef} className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 scroll-reveal">What Sets Us Apart</h2>
          <p className="text-xl text-gray-600 mb-16 max-w-3xl mx-auto scroll-reveal">
            Most training programs hire coaches. We are the coaches -- active professional players who bring real game experience to every session.
          </p>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center why-choose-card apple-hover">
              <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                <Trophy className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-2">200+ Players Trained</h3>
              <p className="text-gray-600">Players who've gone on to make varsity teams, club select squads, and competitive travel teams</p>
            </div>
            <div className="text-center why-choose-card apple-hover">
              <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                <GraduationCap className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-2">Active Pro Coaches</h3>
              <p className="text-gray-600">300+ combined professional matches, including international caps and USL Championship experience</p>
            </div>
            <div className="text-center why-choose-card apple-hover">
              <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                <BarChart3 className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-2">Small Groups Only</h3>
              <p className="text-gray-600">Max 12-15 per session so every player gets individual coaching, corrections, and encouragement</p>
            </div>
            <div className="text-center why-choose-card apple-hover">
              <div className="w-14 h-14 border-2 border-brand-gold/30 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-brand-gold/5" aria-hidden="true">
                <Sparkles className="w-7 h-7 text-brand-gold" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-2">Watsonville Roots</h3>
              <p className="text-gray-600">Built by local athletes for local families. We're invested in this community's kids because we grew up here too.</p>
            </div>
          </div>

          <div className="mt-16 scroll-reveal">
            <Button
              asChild
              size="lg"
              className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
            >
              <Link href="/contact">
                Book Your First Session
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Connected</h2>
          <p className="text-xl mb-8 text-gray-300">
            Get training tips, exclusive drills, and event updates delivered to your inbox
          </p>
          <NewsletterSignup substackUrl="ftylab" darkMode={true} />
        </div>
      </section>
    </div>
  );
}
