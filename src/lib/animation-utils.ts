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

// Performance monitoring
export const checkAnimationPerformance = (): void => {
  if (typeof window === 'undefined') return;

  let layoutCount = 0;
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'layout-shift') {
        layoutCount++;
      }
    }
  });

  observer.observe({ entryTypes: ['layout-shift'] });
}; 