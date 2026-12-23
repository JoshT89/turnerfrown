'use client';

import Link from 'next/link';
import { ArrowLeft, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-[#0A0C10] text-slate-200">
      <div className="container mx-auto max-w-4xl px-4 py-12 space-y-6">
        <Link href="/">
          <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/10">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <header>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">
            Browser Storage
          </span>
          <h1 className="font-display text-5xl font-extrabold uppercase text-white">
            Cookie <span className="text-gradient">Policy</span>
          </h1>
          <p className="mt-2 text-sm font-mono text-slate-400">Last updated: 20 July 2026</p>
        </header>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <Cookie className="w-5 h-5 text-amber-400" />
            What this site stores
          </h2>
          <p className="text-slate-300">
            Turner Frown does not currently use analytics, advertising or marketing cookies.
          </p>
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0B0E14]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-xs uppercase">
                  <th className="p-3">Storage item</th>
                  <th className="p-3">Purpose</th>
                  <th className="p-3">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-slate-200">
                  <td className="p-3 font-mono text-amber-400">cookie_notice_seen</td>
                  <td className="p-3">Remembers that the privacy notice has been dismissed.</td>
                  <td className="p-3">Until you clear site data</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-300">
            This is browser local storage, not an analytics cookie, and is used only to remember your choice.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Third-party content</h2>
          <p className="text-slate-300 leading-relaxed">
            The fitness page includes YouTube videos. YouTube is loaded only when you choose to play a video. Once loaded, YouTube may set cookies or use similar technologies under its own policies.
          </p>
          <p className="text-slate-300 leading-relaxed">
            External links, including links to YouTube, Amazon, Instagram and other websites, are not controlled by Turner Frown. Their privacy and cookie practices apply after you leave this site.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Managing storage</h2>
          <p className="text-slate-300 leading-relaxed">
            You can remove the local setting at any time through your browser&apos;s site-data controls. Blocking third-party cookies may affect embedded YouTube content. For privacy questions, email{' '}
            <a className="text-amber-400 underline hover:text-amber-300" href="mailto:josh@turnerfrown.co.uk">
              josh@turnerfrown.co.uk
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
