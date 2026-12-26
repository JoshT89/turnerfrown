import { pageMetadata } from '@/lib/metadata';
import { contactEmail } from '@/lib/site';

import Link from 'next/link';
import { ArrowLeft, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = pageMetadata('/cookie-policy');

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-[#0A0C10] text-slate-200">
      <div className="container mx-auto max-w-4xl px-4 py-12 space-y-6">
        <Button asChild variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/10">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <header>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">
            Browser Storage
          </span>
          <h1 className="font-display text-5xl font-extrabold uppercase text-white">
            Cookie <span className="text-gradient">Policy</span>
          </h1>
          <p className="mt-2 text-sm font-mono text-slate-400">Last updated: 25 December 2026</p>
        </header>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <Cookie className="w-5 h-5 text-amber-400" />
            What this site stores
          </h2>
          <p className="text-slate-300">
            Turner Frown does not currently use analytics, advertising or marketing cookies.
          </p>
          <p className="text-slate-300">
            The tools use temporary page memory. We do not save your answers in cookies or browser storage. Your browser may cache files and restore pages. Reset private entries before leaving a shared device.
          </p>
          <p className="text-slate-300">
            An older version saved <code>cookie_notice_seen</code> in local storage when you dismissed a notice. This version no longer reads or writes it. You can remove it by clearing site data.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Third-party content</h2>
          <p className="text-slate-300 leading-relaxed">
            The fitness page includes YouTube videos. We show local previews until you choose to load a particular video. That choice connects to Google using YouTube&apos;s privacy-enhanced player. Google receives connection details such as your IP address and may use storage for playback, security or measurement. See <a className="underline text-amber-400" href="https://policies.google.com/technologies/cookies">how Google uses cookies</a>.
          </p>
          <p className="text-slate-300 leading-relaxed">
            You can skip the video and use the written routines. Stop Video removes the player and you can choose again next time. Stopping cannot undo information already sent or clear data stored by Google. External links include YouTube, Amazon, WhatsApp and Instagram. Their privacy and cookie practices apply after you leave this site.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Managing storage</h2>
          <p className="text-slate-300 leading-relaxed">
            Use your browser settings to block or remove third-party data. Blocking third-party cookies may affect embedded YouTube content. For privacy questions, email{' '}
            <a className="text-amber-400 underline hover:text-amber-300" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
