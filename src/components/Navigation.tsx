'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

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

  // Determine if we're on a dark hero page
  const isDarkHero = pathname !== '/';

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
          : isDarkHero
            ? 'bg-transparent py-4'
            : 'bg-white/80 backdrop-blur-sm py-4'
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
          <div className="hidden md:flex items-center space-x-10">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm font-medium tracking-wide transition-all duration-300 ${
                  pathname === item.href 
                    ? 'text-brand-gold' 
                    : isDarkHero && !isScrolled
                      ? 'text-gray-300 hover:text-white'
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
              className={`font-medium px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 ${
                isDarkHero && !isScrolled
                  ? 'bg-brand-gold hover:bg-white text-brand-black hover:text-brand-black'
                  : 'bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white'
              }`}
            >
              <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                Book Training
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors duration-300 ${
              isDarkHero && !isScrolled
                ? 'text-gray-300 hover:text-white'
                : 'text-gray-700 hover:text-brand-black'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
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

        {/* Mobile Menu - Slide down animation */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`py-4 border-t ${
            isDarkHero && !isScrolled ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <div className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    pathname === item.href 
                      ? 'text-brand-gold bg-gray-50 rounded-lg' 
                      : 'text-gray-700 hover:text-brand-black hover:bg-gray-50 rounded-lg'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <Button
                  asChild
                  className="bg-brand-black hover:bg-brand-gold hover:text-brand-black text-white font-medium w-full rounded-full transition-all duration-300"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Training
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
