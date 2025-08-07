'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'Contact', href: '/contact' },
  ];

  const containerColorClasses = isScrolled
    ? 'bg-white/70 border-black/10 text-black'
    : 'bg-black/40 border-white/20 text-white';

  const mobileGlassClasses = isScrolled
    ? 'bg-white/70 text-black border-black/10 ring-1 ring-black/5'
    : 'bg-black/40 text-white border-white/20 ring-1 ring-white/10';

  return (
    <>
      {/* Desktop floating glass nav */}
      <nav className="hidden md:block absolute top-4 left-1/2 -translate-x-1/2 z-50 w-[min(100%-1rem,1100px)] px-0">
        <div className={`flex items-center justify-between px-4 py-2 rounded-full border backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.4)] ring-1 ring-white/10 transition-all duration-300 ${containerColorClasses}`}>
          {/* Logo + Title */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative">
              <Image
                src="/ftylab-logo.png"
                alt="FTY LAB Logo"
                width={48}
                height={58}
                className="h-12 w-auto"
              />
            </div>
            <span className="text-2xl font-bold">FTY LAB</span>
          </Link>

          {/* Desktop Menu */}
          <div className="flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-brand-gold transition-colors duration-200 font-medium text-lg"
              >
                {item.name}
              </Link>
            ))}
            <Button
              asChild
              className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
            >
              <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                Book Training
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile: floating logo left and hamburger right */}
      <div className="md:hidden relative">
        {/* Floating Logo (no circle, pure SVG) */}
        <Link href="/" className="absolute top-4 left-4 z-50">
          <Image
            src="/ftylab-logo.png"
            alt="FTY LAB Logo"
            width={48}
            height={48}
            className="h-10 w-auto drop-shadow-md"
          />
        </Link>

        {/* Floating Hamburger */}
        <button
          className={`absolute top-4 right-4 z-50 p-2 ${isScrolled ? 'text-black' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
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

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <>
            {/* Dim background */}
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className={`fixed z-50 top-16 left-1/2 -translate-x-1/2 w-[min(92%,700px)] p-4 rounded-2xl border backdrop-blur-xl shadow-xl ${mobileGlassClasses}`}>
              <div className="flex flex-col space-y-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="hover:text-brand-gold transition-colors duration-200 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button
                  asChild
                  className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold w-fit"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Training
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
