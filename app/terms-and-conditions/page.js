import { pageMetadata } from '@/lib/metadata';
import { contactEmail } from '@/lib/site';

import Link from 'next/link';
import { AlertTriangle, ArrowLeft, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = pageMetadata('/terms-and-conditions');

export default function TermsAndConditions() {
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
            Terms of Use
          </span>
          <h1 className="font-display text-5xl font-extrabold uppercase text-white">
            Website <span className="text-gradient">Terms</span>
          </h1>
          <p className="mt-2 text-sm font-mono text-slate-400">Last updated: 25 December 2026</p>
        </header>

        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-6 sm:p-7 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-amber-300">
            <AlertTriangle className="w-5 h-5" />
            Important health notice
          </h2>
          <p className="text-amber-100/90 leading-relaxed">
            Turner Frown is a free personal blog. It shares Josh&apos;s experiences and opinions; it is not medical, mental-health, nutritional or fitness advice, and it is not a substitute for a qualified professional.
          </p>
          <p className="text-amber-100/90 leading-relaxed">
            Speak to a qualified professional before changing your exercise, diet or treatment, particularly if you have a medical condition, injury, are pregnant, or have concerns about your mental health. Stop activity if you feel pain or unwell. In an emergency or mental-health crisis, contact local emergency services or an appropriate crisis service.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
            <FileText className="w-5 h-5 text-sky-400" />
            Using this site
          </h2>
          <p className="text-slate-300 leading-relaxed">
            You may use this website for personal, non-commercial purposes. Please use it lawfully and do not interfere with the site, attempt unauthorised access, or misuse its content.
          </p>
          <p className="text-slate-300 leading-relaxed">
            We try to keep content helpful and current, but personal experiences, food prices, nutrition figures and external links can change. Do not rely on the site as a guarantee of safety, suitability or results for you.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Interactive tools on this site — including the headspace check-in, thought circuit breaker, breathing pacer, comfort-zone challenge picker, animated exercise form clips, workout timers, hydration tracker and daily meal/budget calculator — are general self-help illustrations only. They do not constitute clinical assessment, therapy, personal training, or dietary advice, and Josh does not receive or monitor your entries. If you choose to copy or share a message, the text can leave the page through your clipboard or another service. Always check food packaging for allergens and use common sense when trying any physical activity.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Content, links and copyright</h2>
          <p className="text-slate-300 leading-relaxed">
            Unless otherwise stated, original text, branding and site design belong to Turner Frown. You may share links to the site and quote short extracts with clear credit. Do not reproduce substantial parts of the site or use its content commercially without permission.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Event ideas are provisional. Emailing Josh does not reserve a place, sign you up to a mailing list or guarantee an event will take place. Please keep health and personal details out of enquiries.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Third-party websites and videos are provided for convenience. Turner Frown does not control or endorse them and is not responsible for their content, availability, products or privacy practices.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Some links may be recommendations based on personal experience. Any future paid, sponsored or affiliate relationship will be clearly labelled near the relevant content.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Liability and changes</h2>
          <p className="text-slate-300 leading-relaxed">
            These terms do not limit liability for death or personal injury caused by negligence, fraud or any other liability that cannot lawfully be excluded. To the extent permitted by law, Turner Frown is not responsible for loss or harm arising from reliance on this free website or from third-party content.
          </p>
          <p className="text-slate-300 leading-relaxed">
            We may change, remove or update the site and these terms. Please check these terms for changes. These terms are governed by the law of England and Wales, subject to any consumer rights that apply to you.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-white">Contact</h2>
          <p className="text-slate-300 leading-relaxed">
            Questions about these terms:{' '}
            <a className="text-amber-400 underline hover:text-amber-300" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            . Please also read the{' '}
            <Link href="/privacy-policy" className="text-amber-400 underline hover:text-amber-300">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/cookie-policy" className="text-amber-400 underline hover:text-amber-300">
              Cookie Policy
            </Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
