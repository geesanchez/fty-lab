'use client';

import { useEffect, RefObject, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, addAnimationSupportClass, checkAnimationPerformance } from '@/lib/animation-utils';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Reduce pin jitter and make scroll-linked effects feel more responsive
  // Cast to any to avoid TS type mismatch from gsap types package
  (ScrollTrigger as unknown as { config: (opts: Record<string, unknown>) => void }).config({ anticipatePin: 1 });
}

interface ScrollAnimationsProps {
  heroRef?: RefObject<HTMLElement>;
  featuresRef?: RefObject<HTMLElement>;
  programsRef?: RefObject<HTMLElement>;
  testimonialsRef?: RefObject<HTMLElement>;
  ctaRef?: RefObject<HTMLElement>;
  missionRef?: RefObject<HTMLElement>;
  coachesRef?: RefObject<HTMLElement>;
  philosophyRef?: RefObject<HTMLElement>;
  facilityRef?: RefObject<HTMLElement>;
  whyChooseRef?: RefObject<HTMLElement>;
  faqRef?: RefObject<HTMLElement>;
  contactRef?: RefObject<HTMLElement>;
  mapRef?: RefObject<HTMLElement>;
}

export default function ScrollAnimations({
  heroRef,
  featuresRef,
  programsRef,
  testimonialsRef,
  ctaRef,
  missionRef,
  coachesRef,
  philosophyRef,
  facilityRef,
  whyChooseRef,
  faqRef,
  contactRef,
  mapRef
}: ScrollAnimationsProps) {

  // Create a stable dependency array that only includes defined refs
  const refs = useMemo(() => [
    heroRef, featuresRef, programsRef, testimonialsRef, ctaRef, 
    missionRef, coachesRef, philosophyRef, facilityRef, whyChooseRef, 
    faqRef, contactRef, mapRef
  ].filter(Boolean), [
    heroRef, featuresRef, programsRef, testimonialsRef, ctaRef, 
    missionRef, coachesRef, philosophyRef, facilityRef, whyChooseRef, 
    faqRef, contactRef, mapRef
  ]);

  useEffect(() => {
    // Add animation support classes
    addAnimationSupportClass();
    
    // Check for reduced motion preference
    if (prefersReducedMotion()) {
      return; // Don't initialize animations if user prefers reduced motion
    }
    
    // Monitor animation performance
    checkAnimationPerformance();

    // Hero Section - Pin with scrubbed video (desktop only)
    if (heroRef?.current) {
      const isSmallScreen = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
      if (!isSmallScreen) {
      let videoRaf = 0;
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "+=100vh",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          // Scrubbed video effect with requestAnimationFrame for performance
          cancelAnimationFrame(videoRaf);
          videoRaf = requestAnimationFrame(() => {
            const video = heroRef.current?.querySelector('video');
            if (video && video.duration) {
              video.currentTime = self.progress * video.duration;
            }
          });
        }
      });
      }

      // Staggered text reveals (faster, non-scrubbed for smoother feel)
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-text'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 70%",
            once: true
          }
        }
      );
    }

    // Features Section - Staggered card reveals
    if (featuresRef?.current) {
      gsap.fromTo(
        featuresRef.current.querySelectorAll('.feature-card'),
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
            once: true
          }
        }
      );
    }

      // Programs Section - Pin with scrubbed highlights
  if (programsRef?.current) {
    // Program card reveals
    gsap.fromTo(
      programsRef.current.querySelectorAll('.program-card'),
      { y: 60, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: programsRef.current,
          start: "top 80%",
          once: true
        }
      }
    );
  }

  // FAQ Section - Staggered card reveals
  if (faqRef?.current) {
    gsap.fromTo(
      faqRef.current.querySelectorAll('.faq-card'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: faqRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // About Page Animations
  // Mission Section
  if (missionRef?.current) {
    gsap.fromTo(
      missionRef.current.querySelectorAll('.mission-card'),
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: missionRef.current,
          start: "top 80%",
          once: true
        }
      }
    );
  }

  // Coaches Section
  if (coachesRef?.current) {
    gsap.fromTo(
      coachesRef.current.querySelectorAll('.coach-card'),
      { y: 60, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: coachesRef.current,
          start: "top 80%",
          once: true
        }
      }
    );
  }

  // Philosophy Section
  if (philosophyRef?.current) {
    gsap.fromTo(
      philosophyRef.current.querySelectorAll('.philosophy-card'),
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: philosophyRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // Facility Section
  if (facilityRef?.current) {
    gsap.fromTo(
      facilityRef.current.querySelectorAll('.facility-card'),
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: facilityRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // Why Choose Section
  if (whyChooseRef?.current) {
    gsap.fromTo(
      whyChooseRef.current.querySelectorAll('.why-choose-card'),
      { y: 40, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.45,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: whyChooseRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // Contact Page Animations
  // Contact Form Section
  if (contactRef?.current) {
    gsap.fromTo(
      contactRef.current.querySelectorAll('.contact-form-card'),
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 85%",
          once: true
        }
      }
    );

    gsap.fromTo(
      contactRef.current.querySelectorAll('.contact-detail-card'),
      { x: 50, opacity: 0, scale: 0.95 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // Map Section
  if (mapRef?.current) {
    gsap.fromTo(
      mapRef.current.querySelectorAll('.map-info-card'),
      { x: -50, opacity: 0, scale: 0.95 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: mapRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  // Contact FAQ Section
  if (faqRef?.current) {
    gsap.fromTo(
      faqRef.current.querySelectorAll('.contact-faq-card'),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: faqRef.current,
          start: "top 85%",
          once: true
        }
      }
    );
  }

      // Testimonials - Simple reveals
  if (testimonialsRef?.current) {
      gsap.fromTo(
        testimonialsRef.current.querySelectorAll('.testimonial-card'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: "top 85%",
            once: true
          }
        }
      );
    }

    // CTA Section - Pin with progress indicator
    if (ctaRef?.current) {
      ScrollTrigger.create({
        trigger: ctaRef.current,
        start: "top center",
        end: "+=60vh",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          // Progress indicator animation
          const progressBar = ctaRef.current?.querySelector('.progress-bar');
          if (progressBar) {
            gsap.set(progressBar, { scaleX: self.progress });
          }
        }
      });
    }

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [
    heroRef,
    featuresRef,
    programsRef,
    testimonialsRef,
    ctaRef,
    missionRef,
    coachesRef,
    philosophyRef,
    facilityRef,
    whyChooseRef,
    faqRef,
    contactRef,
    mapRef,
  ]);

  return null; // This component doesn't render anything visible
} 