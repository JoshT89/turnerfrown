import { pageMetadata } from '@/lib/metadata';
import { contactEmail } from '@/lib/site';

import Link from 'next/link';
import { ArrowLeft, Mail, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const updated = '25 December 2026';

export const metadata = pageMetadata('/privacy-policy');

export default function PrivacyPolicy() {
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
            Turner Frown is a free personal blog, operated by Josh, sharing personal experiences of fitness, food and mental wellbeing. For UK data-protection purposes, Josh, who runs TurnerFrown, is the controller for personal information described below.
          </p>
          <p className="text-slate-300">
            Contact:{' '}
            <a className="text-amber-400 underline hover:text-amber-300" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">What we collect and why</h2>
          <p className="text-slate-300">
            The website has no accounts, contact forms, newsletter, payments or analytics service.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-slate-300">
            <li>The check-in, thought exercise, timers, checklists, meal planner and water log run in your browser. The site does not send these entries to Josh or save them in a database. No one monitors them for distress. Clear private entries before leaving a shared device.</li>
            <li>If you email us, we receive the name, email address and message you choose to send. We use this only to read, reply to and manage that correspondence.</li>
            <li>Our host, Vercel, processes technical information such as your IP address, the requested page, browser and time to deliver and protect the site. Our email provider processes messages and delivery information.</li>
            <li>Loading a workout player connects your device to YouTube (Google), which can receive your IP address, our site origin and playback activity. Read the <a className="underline text-amber-400" href="https://policies.google.com/privacy">Google privacy policy</a> before choosing to load it.</li>
          </ul>
          <p className="text-slate-300">Contact is optional. Please leave out medical details and other people&apos;s private information. Email and Instagram are for general queries only. We cannot provide urgent help or confidential care.</p>
          <p className="text-slate-300">Choosing WhatsApp passes the draft, including any name you enter, to WhatsApp in a link before you send it. It could remain in browser history. Share opens your device&apos;s sharing options. Copy places text on your clipboard, which may sync to other devices. External services have their own privacy policies.</p>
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
            Hosting, email and external services may process information outside the UK. You can contact Josh to ask where information is processed and request details of any applicable transfer safeguards. See also the <a href="https://vercel.com/legal/privacy-notice" className="underline text-amber-400">Vercel privacy policy</a>.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Cookies and local storage</h2>
          <p className="text-slate-300 leading-relaxed">
            TurnerFrown does not save a tracking or notice preference on your device. There are no analytics or advertising cookies set by the app. See the{' '}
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
            <strong className="text-white">Right to object:</strong> you may object at any time to processing based on legitimate interests.</p>
          <p className="text-slate-300 leading-relaxed">Please email Josh about any privacy concerns. You also have the right to complain to the{' '}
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
