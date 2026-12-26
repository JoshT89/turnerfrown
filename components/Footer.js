import { contactEmail } from '@/lib/site';

import { Mail, Instagram, Heart, PhoneCall, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080A0E] text-slate-300 border-t border-white/[0.08]">
      {/* UK Crisis / Support Strip — Discreet & Always Accessible */}
      <div className="border-b border-white/[0.06] bg-[#0D1117]">
        <div className="container mx-auto px-4 py-3.5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <PhoneCall className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span>UK support. In immediate danger, call <a className="underline text-white" href="tel:999">999</a>.</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] text-slate-300">
              <a href="tel:116123" className="inline-block py-2 hover:text-amber-400 transition-colors">
                Samaritans: <strong className="text-white">116 123</strong> (24/7)
              </a>
              <span className="text-slate-600 hidden sm:inline">|</span>
              <a href="tel:0800585858" className="inline-block py-2 hover:text-amber-400 transition-colors">
                CALM: <strong className="text-white">0800 58 58 58</strong> (5pm–midnight)
              </a>
              <span className="text-slate-600 hidden sm:inline">|</span>
              <a href="tel:111" className="inline-block py-2 hover:text-amber-400 transition-colors">
                NHS (England): <strong className="text-white">111</strong>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/95 p-1 rounded-lg shadow">
                <Image
                  src="/tflogo.png"
                  alt="TurnerFrown Logo"
                  width={30}
                  height={30}
                  className="rounded block"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-wider text-white leading-none">
                  TURNER<span className="text-gradient">FROWN</span>
                </h3>
                <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mt-1">
                  Fitness, Food &amp; Mental Wellbeing
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Built by Josh to share real-world habits, routines, and perspective for men working through tough times.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 hover:border-amber-500/40 hover:text-amber-400 transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                {contactEmail}
              </a>
              <a
                href="https://instagram.com/turnerfrown"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 hover:border-amber-500/40 hover:text-amber-400 transition-all"
              >
                <Instagram className="w-3.5 h-3.5 text-amber-400" />
                @turnerfrown
              </a>
            </div>
            <p className="text-xs text-slate-400">For general enquiries only. Please keep health details private. Josh cannot respond to emergencies.</p>
          </div>

          {/* Pillars Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-slate-300 hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/mental-health" className="text-slate-300 hover:text-sky-400 transition-colors">
                  Mental Health
                </Link>
              </li>
              <li>
                <Link href="/fitness" className="text-slate-300 hover:text-orange-400 transition-colors">
                  Fitness
                </Link>
              </li>
              <li>
                <Link href="/diet" className="text-slate-300 hover:text-emerald-400 transition-colors">
                  Nutrition
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-slate-300 hover:text-amber-400 transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">Transparency &amp; Legal</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>
                <Link href="/legal" className="text-slate-400 hover:text-white transition-colors">
                  Legal Info
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-slate-400 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-slate-400 hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
            <div className="pt-2 flex items-start gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500/80 flex-shrink-0 mt-0.5" />
              <span>
                Personal opinion &amp; experiences only — Josh is not a doctor, therapist, PT, or nutritionist.{' '}
                <Link href="/legal" className="text-amber-400 underline underline-offset-2">
                  Read full disclaimer
                </Link>
                .
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span>© {currentYear} TurnerFrown. All rights reserved.</span>
              <Heart className="w-3 h-3 text-amber-500 fill-amber-500/30" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono text-[11px]">
              <span>Made in the UK</span>
              <span className="hidden sm:inline text-slate-700">•</span>
              <span>Based in England &amp; Wales</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
