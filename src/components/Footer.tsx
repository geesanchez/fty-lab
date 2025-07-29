import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Image
                  src="/ftylab-logo.png"
                  alt="FTY LAB Logo"
                  width={40}
                  height={48}
                  className="h-10 w-auto"
                />
              </div>
              <span className="text-xl font-bold">FTY LAB</span>
            </div>
            <p className="text-gray-300 text-sm">
              Elite soccer training facility in Watsonville, CA. Train like a pro, with a pro.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/ftylab831"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-brand-gold transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-300 hover:text-brand-gold transition-colors">
                Home
              </Link>
              <Link href="/about" className="block text-gray-300 hover:text-brand-gold transition-colors">
                About
              </Link>
              <Link href="/programs" className="block text-gray-300 hover:text-brand-gold transition-colors">
                Programs
              </Link>
              <Link href="/contact" className="block text-gray-300 hover:text-brand-gold transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Programs</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>Monthly Training</p>
              <p>3-Month Package</p>
              <p>4v4 Pickup Soccer</p>
              <p>Summer Camps</p>
              <p>Private Training</p>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Stay Connected</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>121A Hall Rd</p>
              <p>Watsonville, CA 95076</p>
              <p>(831) 359-1586</p>
              <p>ftylab831@gmail.com</p>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <p className="text-sm font-medium">Get training tips and updates!</p>
              <div className="flex space-x-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                />
                <Button
                  size="sm"
                  className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  Subscribe
                </Button>
              </div>
              <p className="text-xs text-gray-400">
                Get training tips, exclusive drills, and event updates!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 FTY LAB. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-gray-400 hover:text-brand-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-gray-400 hover:text-brand-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
