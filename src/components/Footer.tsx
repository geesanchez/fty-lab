import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
                href="https://instagram.com/fty.lab"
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
              <Link href="/" className="block py-1 text-gray-300 hover:text-brand-gold focus-visible:text-brand-gold focus-visible:outline-none transition-colors">
                Home
              </Link>
              <Link href="/about" className="block py-1 text-gray-300 hover:text-brand-gold focus-visible:text-brand-gold focus-visible:outline-none transition-colors">
                About
              </Link>
              <Link href="/programs" className="block py-1 text-gray-300 hover:text-brand-gold focus-visible:text-brand-gold focus-visible:outline-none transition-colors">
                Programs
              </Link>
              <Link href="/faq" className="block py-1 text-gray-300 hover:text-brand-gold focus-visible:text-brand-gold focus-visible:outline-none transition-colors">
                FAQ
              </Link>
              <Link href="/contact" className="block py-1 text-gray-300 hover:text-brand-gold focus-visible:text-brand-gold focus-visible:outline-none transition-colors">
                Contact
              </Link>
              <Link href="/waitlist" className="block py-1 text-gray-300 hover:text-brand-gold focus-visible:text-brand-gold focus-visible:outline-none transition-colors">
                Join Waitlist
              </Link>
            </div>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Programs</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <Link href="/programs/one-on-one" className="block hover:text-brand-gold transition-colors">1-on-1 Training</Link>
              <Link href="/programs/groups" className="block hover:text-brand-gold transition-colors">Group Sessions</Link>
              <Link href="/programs/pickup" className="block hover:text-brand-gold transition-colors">4v4 Pickup</Link>
              <Link href="/programs/rentals" className="block hover:text-brand-gold transition-colors">Field Rentals</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>121A Hall Rd</p>
              <p>Watsonville, CA 95076</p>
              <p>(831) 359-1586</p>
              <p>ftylab831@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2026 FTY LAB. All rights reserved.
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
