// Animation utility functions for Apple-style scroll experiences

export const supportsScrollDrivenAnimations = (): boolean => {
  if (typeof window === 'undefined') return false;
  return CSS.supports('animation-timeline: view()');
};

export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const addAnimationSupportClass = (): void => {
  if (typeof window === 'undefined') return;
  
  const html = document.documentElement;
  
  if (!supportsScrollDrivenAnimations()) {
    html.classList.add('no-sda'); // no scroll-driven animations
  }
  
  if (prefersReducedMotion()) {
    html.classList.add('reduced-motion');
  }
};

export const disableAnimations = (): void => {
  if (typeof window === 'undefined') return;
  
  // Disable GSAP ScrollTriggers
  if (window.gsap?.ScrollTrigger) {
    window.gsap.ScrollTrigger.getAll().forEach(trigger => trigger.disable());
  }
  
  // Add class to disable CSS animations
  document.documentElement.classList.add('no-anim');
};

export const enableAnimations = (): void => {
  if (typeof window === 'undefined') return;
  
  // Re-enable GSAP ScrollTriggers
  if (window.gsap?.ScrollTrigger) {
    window.gsap.ScrollTrigger.getAll().forEach(trigger => trigger.enable());
  }
  
  // Remove class to enable CSS animations
  document.documentElement.classList.remove('no-anim');
};

// Performance monitoring
export const checkAnimationPerformance = (): void => {
  if (typeof window === 'undefined') return;
  
  // Monitor for layout thrashing
  let layoutCount = 0;
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'layout-shift') {
        layoutCount++;
        if (layoutCount > 10) {
          console.warn('High layout shift detected, consider optimizing animations');
        }
      }
    }
  });
  
  observer.observe({ entryTypes: ['layout-shift'] });
};

// Lazy loading for heavy animation assets
export const lazyLoadAnimationAssets = (callback: () => void): void => {
  if (typeof window === 'undefined') return;
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.1 }
  );
  
  // Observe the viewport
  observer.observe(document.body);
};

// Declare global GSAP types
declare global {
  interface Window {
    gsap?: {
      ScrollTrigger?: {
        getAll: () => Array<{ disable: () => void; enable: () => void }>;
      };
    };
  }
} 