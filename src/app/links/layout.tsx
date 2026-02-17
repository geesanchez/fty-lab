'use client';

import { useEffect } from 'react';

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="links-page fixed inset-0 z-50 overflow-hidden bg-brand-black">
      {children}
    </div>
  );
}
