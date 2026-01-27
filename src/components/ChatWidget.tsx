'use client';

import { useEffect } from 'react';

interface ChatWidgetProps {
  publicKey?: string;
}

/**
 * Tidio Chat Widget
 *
 * Setup instructions:
 * 1. Go to https://www.tidio.com and create a free account
 * 2. After setup, go to Settings > Developer > Get the code
 * 3. Copy your public key from the script (the part after //code.tidio.co/)
 * 4. Add it to your .env.local: NEXT_PUBLIC_TIDIO_KEY=your_key_here
 *
 * Tidio free tier includes:
 * - Live chat
 * - Up to 50 conversations/month with AI
 * - Chatbot builder
 * - Mobile app
 */
export default function ChatWidget({ publicKey }: ChatWidgetProps) {
  const tidioKey = publicKey || process.env.NEXT_PUBLIC_TIDIO_KEY;

  useEffect(() => {
    if (!tidioKey) return;

    // Check if Tidio is already loaded
    if (document.getElementById('tidio-script')) return;

    const script = document.createElement('script');
    script.id = 'tidio-script';
    script.src = `//code.tidio.co/${tidioKey}.js`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup on unmount (though typically chat widgets stay loaded)
      const existingScript = document.getElementById('tidio-script');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [tidioKey]);

  // Don't render anything visible - Tidio handles its own UI
  return null;
}
