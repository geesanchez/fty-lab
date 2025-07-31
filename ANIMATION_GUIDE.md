# 🍎 Apple-Style Scroll Animations for FTY Lab

A comprehensive animation system inspired by Apple's signature scroll experiences, built with GSAP ScrollTrigger and CSS scroll-driven animations.

## 🚀 Features

### **Core Animation Types**
- **Scroll-Driven Reveals**: CSS `animation-timeline` with progressive enhancement
- **Pinned Sections**: GSAP ScrollTrigger for sticky content
- **Scrubbed Media**: Video/image sequence control tied to scroll progress
- **Staggered Animations**: Sequential element reveals with configurable delays
- **Apple-Style Hover Effects**: Subtle lift and scale interactions

### **Performance & Accessibility**
- **GPU-Accelerated**: Transform and opacity only animations
- **Reduced Motion Support**: Respects `prefers-reduced-motion` preference
- **Progressive Enhancement**: Graceful fallbacks for unsupported browsers
- **Intersection Observer**: Lazy loading for heavy animation assets
- **Performance Monitoring**: Layout thrashing detection and warnings

## 📁 File Structure

```
src/
├── components/
│   └── ScrollAnimations.tsx     # Main GSAP ScrollTrigger controller
├── lib/
│   └── animation-utils.ts       # Utility functions and feature detection
├── app/
│   ├── globals.css              # CSS scroll-driven animations
│   ├── page.tsx                 # Updated homepage with animations
│   └── labs/
│       └── scroll-proto/        # Test page for animation demos
```

## 🎯 Implementation Guide

### **1. Basic Setup**

The animation system is already integrated into your homepage. Key components:

```tsx
// In your page component
import ScrollAnimations from '@/components/ScrollAnimations';

export default function YourPage() {
  return (
    <div>
      <ScrollAnimations />
      {/* Your content with animation classes */}
    </div>
  );
}
```

### **2. CSS Animation Classes**

Use these classes for scroll-driven animations:

```css
/* Basic reveal animations */
.scroll-reveal          /* Fade in from bottom */
.scroll-reveal-scale    /* Scale and fade in */
.scroll-reveal-left     /* Slide in from left */
.scroll-reveal-right    /* Slide in from right */

/* Staggered delays */
.scroll-reveal-delay-1  /* 0.1s delay */
.scroll-reveal-delay-2  /* 0.2s delay */
.scroll-reveal-delay-3  /* 0.3s delay */
.scroll-reveal-delay-4  /* 0.4s delay */

/* Apple-style hover effects */
.apple-hover           /* Lift and scale on hover */
```

### **3. GSAP ScrollTrigger Integration**

The system automatically handles:
- **Hero Section**: Pinned with scrubbed video and staggered text reveals
- **Features Section**: Staggered card animations with hover effects
- **Programs Section**: Pinned content with scrubbed highlights
- **Testimonials**: Simple reveal animations
- **CTA Section**: Pinned with progress indicator

### **4. Custom Animations**

To add custom ScrollTrigger animations:

```tsx
// In ScrollAnimations.tsx
ScrollTrigger.create({
  trigger: ".your-section",
  start: "top center",
  end: "+=100vh",
  pin: true,
  scrub: 1,
  onUpdate: (self) => {
    // Custom animation logic
  }
});
```

## 🎨 Animation Examples

### **CSS Scroll-Driven Animation**
```css
@keyframes riseIn {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.scroll-reveal {
  animation: riseIn linear both;
  animation-timeline: view();
  animation-range: entry 20% cover 60%;
}
```

### **GSAP ScrollTrigger**
```tsx
gsap.fromTo(
  ".feature-card",
  { y: 60, opacity: 0, scale: 0.95 },
  {
    y: 0,
    opacity: 1,
    scale: 1,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".features-section",
      start: "top 70%",
      end: "bottom 30%",
      scrub: 1
    }
  }
);
```

## ♿ Accessibility Features

### **Reduced Motion Support**
```css
@media (prefers-reduced-motion: reduce) {
  .scroll-reveal,
  .scroll-reveal-scale,
  .scroll-reveal-left,
  .scroll-reveal-right {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
```

### **Feature Detection**
```tsx
// Automatically adds fallback classes
addAnimationSupportClass();

// Check support
if (!supportsScrollDrivenAnimations()) {
  // Use GSAP fallbacks
}
```

## ⚡ Performance Optimization

### **Best Practices**
- ✅ Animate `transform` and `opacity` only
- ✅ Use `will-change` for GPU acceleration
- ✅ Avoid layout-triggering properties
- ✅ Batch DOM reads/writes
- ✅ Lazy load heavy assets

### **Performance Monitoring**
```tsx
// Automatically monitors for layout thrashing
checkAnimationPerformance();
```

## 🧪 Testing

### **Test Page**
Visit `/labs/scroll-proto` to see all animations in action with controls to enable/disable them.

### **Browser Support**
- **CSS Scroll-Driven Animations**: Chrome 115+, Safari 16.4+, Firefox 113+
- **GSAP ScrollTrigger**: All modern browsers
- **Fallbacks**: Graceful degradation for unsupported browsers

### **Performance Testing**
1. Open DevTools Performance panel
2. Record while scrolling
3. Check for 60fps animations
4. Monitor for layout thrashing warnings

## 🔧 Customization

### **Animation Timing**
```css
/* Adjust animation ranges */
.scroll-reveal {
  animation-range: entry 10% cover 80%; /* More aggressive */
}

/* Custom easing */
.scroll-reveal {
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

### **GSAP Configuration**
```tsx
// In ScrollAnimations.tsx
ScrollTrigger.create({
  trigger: ".section",
  start: "top center",    // When to start
  end: "+=100vh",         // How long to pin
  pin: true,              // Enable pinning
  scrub: 1,               // Smooth scrubbing
  markers: true           // Debug markers (remove in production)
});
```

## 🚨 Troubleshooting

### **Common Issues**

1. **Animations not working**
   - Check if `prefers-reduced-motion` is enabled
   - Verify GSAP is properly loaded
   - Check browser console for errors

2. **Performance issues**
   - Ensure only `transform`/`opacity` are animated
   - Check for layout thrashing warnings
   - Reduce animation complexity on mobile

3. **Layout shifts**
   - Use `transform` instead of changing layout properties
   - Add proper fallback states
   - Test with reduced motion enabled

### **Debug Mode**
```tsx
// Enable ScrollTrigger markers
ScrollTrigger.create({
  // ... your config
  markers: true  // Shows trigger points
});
```

## 📊 Performance Metrics

### **Target Metrics**
- **60fps animations** on mid-tier mobile devices
- **< 16ms frame time** for smooth scrolling
- **< 10 layout shifts** per page load
- **< 2.5MB** total animation assets

### **Monitoring**
```tsx
// Performance monitoring is automatic
checkAnimationPerformance();
```

## 🔄 Rollback Plan

### **Quick Disable**
```tsx
// Disable all animations
disableAnimations();

// Re-enable animations
enableAnimations();
```

### **CSS Override**
```css
/* Add to any stylesheet to disable animations */
.no-anim * {
  animation: none !important;
  transition: none !important;
}
```

## 📚 Resources

- [GSAP ScrollTrigger Documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [CSS Scroll-Driven Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations)
- [WebKit Scroll-Driven Animations Guide](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
- [Reduced Motion Best Practices](https://web.dev/articles/prefers-reduced-motion)

---

**Built with ❤️ for FTY Lab** - Bringing Apple's signature scroll experience to soccer training websites. 