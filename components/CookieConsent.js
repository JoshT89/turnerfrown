'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CookieConsent() {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    setShowNotice(!localStorage.getItem('cookie_notice_seen'));
  }, []);

  const dismiss = () => {
    localStorage.setItem('cookie_notice_seen', 'true');
    setShowNotice(false);
  };

  if (!showNotice) return null;

  return (
    <aside className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-lg border border-gray-200 bg-white p-4 shadow-xl" aria-label="Privacy notice">
      <div className="flex gap-3">
        <Cookie className="mt-0.5 h-6 w-6 flex-none text-orange-600" />
        <div className="space-y-3">
          <p className="text-sm text-gray-700">
            Turner Frown stores a small local setting so this notice is not shown repeatedly. We do not currently use analytics or advertising cookies.
            YouTube content is only loaded if you choose to play a video.
          </p>
          <div className="flex items-center gap-3">
            <Button onClick={dismiss} size="sm" className="bg-purple-600 text-white hover:bg-purple-700">Got it</Button>
            <Link href="/cookie-policy" className="text-sm font-medium text-purple-700 hover:underline">Cookie policy</Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
