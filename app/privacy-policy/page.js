'use client';

import Link from 'next/link';
import { ArrowLeft, Mail, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const updated = '20 July 2026';

export default function PrivacyPolicy() {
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
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400 block mb-2">
            Data &amp; Privacy
          </span>
          <h1 className="font-display text-5xl font-extrabold uppercase text-white">
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p className="mt-2 text-sm font-mono text-slate-400">Last updated: {updated}</p>
        </header>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <Shield className="w-5 h-5 text-sky-400" />
            Who we are
          </h2>
          <p className="text-slate-300 leading-relaxed">
            Turner Frown is a free personal blog, operated by Josh, sharing personal experiences of fitness, food and mental wellbeing. For UK data-protection purposes, Josh trading as Turner Frown is the controller for personal information described below.
          </p>
          <p className="text-slate-300">
            Contact:{' '}
            <a className="text-amber-400 underline hover:text-amber-300" href="mailto:josh@turnerfrown.co.uk">
              josh@turnerfrown.co.uk
            </a>.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">What we collect and why</h2>
          <p className="text-slate-300">
            The website has no accounts, contact forms, newsletter, payments or analytics service.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-slate-300">
            <li>If you email us, we receive the name, email address and message you choose to send. We use this only to read, reply to and manage that correspondence.</li>
            <li>Our hosting and email providers may process limited technical information, such as IP address and server logs, to deliver, secure and troubleshoot their services.</li>
            <li>If you choose to play an embedded YouTube video, YouTube may process information under its own privacy policy.</li>
          </ul>
          <p className="text-slate-300">We do not sell personal information or use it for advertising.</p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Lawful basis, sharing and retention</h2>
          <p className="text-slate-300 leading-relaxed">
            We rely on legitimate interests to operate, secure and respond to messages about this free website. We share data only where necessary with service providers that run the site or email service, or where required by law.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Email correspondence is normally deleted within 12 months after the last contact unless it is needed longer for a legal issue. Technical logs are kept according to the relevant provider&apos;s retention settings.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Some providers, including YouTube when you choose to play a video, may process data outside the UK. Their own policies explain their safeguards and handling.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Cookies and local storage</h2>
          <p className="text-slate-300 leading-relaxed">
            This site stores a single local setting to remember that you have seen the privacy notice. It does not currently use analytics or advertising cookies. See the{' '}
            <Link href="/cookie-policy" className="text-amber-400 underline hover:text-amber-300">
              Cookie Policy
            </Link>{' '}
            for details.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Your rights</h2>
          <p className="text-slate-300 leading-relaxed">
            Depending on the circumstances, you may ask to access, correct, delete, restrict or object to use of your personal information, or ask for a portable copy. Email us to make a request.
          </p>
          <p className="text-slate-300 leading-relaxed">
            <strong className="text-white">Right to object:</strong> you may object at any time to processing based on legitimate interests. You can also complain to the{' '}
            <a
              className="text-amber-400 underline hover:text-amber-300"
              href="https://ico.org.uk/make-a-complaint/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Information Commissioner&apos;s Office
            </a>.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <Mail className="w-5 h-5 text-amber-400" />
            Changes
          </h2>
          <p className="text-slate-300 leading-relaxed">
            We may update this notice when the website changes. The current version will always appear on this page with its revision date.
          </p>
        </div>
      </div>
    </div>
  );
}
