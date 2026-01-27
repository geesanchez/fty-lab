'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mount flag for portals
  useEffect(() => setIsMounted(true), []);

  // Lock body scroll when mobile menu is open and focus trap basic handling
  useEffect(() => {
    if (isMobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const onKeydown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsMobileMenuOpen(false);
        if (e.key === 'Tab' && menuRef.current) {
          const focusable = menuRef.current.querySelectorAll<HTMLElement>(
            'a, button, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const active = document.activeElement as HTMLElement | null;
          if (e.shiftKey && active === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      window.addEventListener('keydown', onKeydown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', onKeydown);
      };
    }
  }, [isMobileMenuOpen]);

  // Auto-close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Desktop CTA magnetic hover (reduced-motion aware)
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const max = 8; // px
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const tx = (x / (rect.width / 2)) * max;
        const ty = (y / (rect.height / 2)) * max;
        el.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.transform = 'translate(0, 0)';
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', reset);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', reset);
      reset();
    };
  }, []);

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'Schedule', href: '/schedule' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  // Determine if we're on a dark hero page
  const isDarkHero = pathname !== '/';

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-white/95 backdrop-blur-md shadow-md py-4'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo - No text, just the icon */}
          <Link href="/" className="flex items-center group">
            <div className="relative transition-transform duration-300 group-hover:scale-110">
              <Image
                src="/ftylab-logo.png"
                alt="FTY LAB Logo"
                width={48}
                height={58}
                className={`transition-all duration-300 ${
                  isScrolled ? 'h-10 w-auto' : 'h-12 w-auto'
                }`}
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className={`hidden md:flex items-center ${isScrolled ? 'space-x-8' : 'space-x-10'}`}>
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm font-medium tracking-wide transition-all duration-300 ${
                  pathname === item.href 
                    ? 'text-brand-gold' 
                    : 'text-gray-700 hover:text-brand-black'
                }`}
              >
                {item.name}
                <span 
                  className={`absolute -bottom-1 left-0 h-0.5 bg-brand-gold transition-all duration-300 ${
                    pathname === item.href ? 'w-full' : 'w-0 hover:w-full'
                  }`}
                />
              </Link>
            ))}
            <Button
              asChild
              className="font-medium px-6 py-2 rounded-full transition-transform duration-200 bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
              <Link ref={ctaRef} href="https://book-ftylab.as.me/" target="_blank">
                Book Training
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 transition-colors duration-300 text-gray-700 hover:text-brand-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu - Overlay and Drawer via Portal to body */}
        {isMounted && createPortal(
          <>
            {isMobileMenuOpen && (
              <div
                className="fixed inset-0 z-[55] bg-black/40 md:hidden"
                aria-hidden="true"
                onClick={() => setIsMobileMenuOpen(false)}
              />
            )}
            <div
              id="mobile-menu"
              ref={menuRef}
              className={`md:hidden fixed top-0 right-0 z-[60] h-full w-[85%] max-w-sm bg-white shadow-xl transition-transform duration-300 ease-out ${
                isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
              }`}
              role="dialog"
              aria-modal="true"
            >
              <div className={`pt-[calc(env(safe-area-inset-top)+16px)] pb-6 border-b ${
                isDarkHero && !isScrolled ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <div className="px-4 flex items-center justify-between">
                  <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
                    <Image src="/ftylab-logo.png" alt="FTY LAB Logo" width={32} height={38} />
                  </Link>
                  <button
                    className="p-2 text-gray-700 hover:text-brand-black"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="px-4 py-6 flex flex-col space-y-4 overflow-y-auto">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2 text-base font-medium rounded-lg transition-all duration-300 ${
                      pathname === item.href 
                        ? 'text-brand-gold bg-gray-50' 
                        : 'text-gray-700 hover:text-brand-black hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={pathname === item.href ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-2 pb-6">
                  <Button
                    asChild
                    className="bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white font-medium w-full rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
                  >
                    <Link href="https://book-ftylab.as.me/" target="_blank">
                      Book Training
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
      </div>
    </nav>
  );
}
