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
    <aside
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#12161D]/95 backdrop-blur-xl p-4 shadow-2xl"
      aria-label="Privacy notice"
    >
      <div className="flex gap-3.5">
        <div className="flex-none w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
          <Cookie className="h-5 w-5 text-amber-400" />
        </div>
        <div className="space-y-3">
          <p className="text-sm text-slate-300 leading-relaxed">
            Turner Frown stores a small local setting so this notice is not shown repeatedly. We do not currently use analytics or advertising cookies.
            YouTube content is only loaded if you choose to play a video.
          </p>
          <div className="flex items-center gap-3">
            <Button
              onClick={dismiss}
              size="sm"
              className="bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold rounded-full px-5"
            >
              Got it
            </Button>
            <Link
              href="/cookie-policy"
              className="text-sm font-medium text-amber-400 hover:text-amber-300 hover:underline"
            >
              Cookie policy
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
