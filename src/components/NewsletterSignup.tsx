'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface NewsletterSignupProps {
  substackUrl?: string;
  darkMode?: boolean;
}

export default function NewsletterSignup({ 
  substackUrl = 'ftylab',
  darkMode = true 
}: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Open Substack in new tab with email pre-filled
    const substackSignupUrl = `https://${substackUrl}.substack.com/?utm_source=ftylab-website&email=${encodeURIComponent(email)}`;
    window.open(substackSignupUrl, '_blank');
    
    // Show success message
    setStatus('success');
    setEmail('');
    
    // Reset after 3 seconds
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col space-y-4" aria-label="Newsletter signup">
      <div className="flex flex-col sm:flex-row gap-4">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <Input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          disabled={status === 'loading'}
          aria-describedby="newsletter-hint"
          className={darkMode
            ? "flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            : "flex-1"
          }
        />
        <Button 
          type="submit" 
          disabled={status === 'loading'}
          className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
        >
          {status === 'loading' ? 'Opening...' : 'Subscribe'}
        </Button>
      </div>
      
      {status === 'success' ? (
        <p className="text-sm text-green-500" role="status" aria-live="polite">
          <Check className="w-4 h-4 inline-block mr-1" aria-hidden="true" /> Redirecting to Substack to complete your subscription...
        </p>
      ) : (
        <p id="newsletter-hint" className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <span className="inline-flex items-center">
            Powered by
            <svg className="ml-1.5 mr-1 h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
            </svg>
            <span className="font-medium">Substack</span>
          </span>
          <span className="mx-2" aria-hidden="true">•</span>
          No spam, unsubscribe anytime
        </p>
      )}
    </form>
  );
}