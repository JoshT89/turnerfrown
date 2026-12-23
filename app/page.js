'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dumbbell,
  Apple,
  Brain,
  Calendar,
  ArrowRight,
  MessageSquare,
  Flame,
  Shield,
  Zap,
  Compass,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import MateCheckInModal from '@/components/MateCheckInModal';

const CHECK_IN_STATES = [
  {
    id: 'stressed',
    label: 'Head’s Spinning',
    sub: 'Overthinking / anxious',
    accent: 'border-sky-500/50 bg-sky-500/10 text-sky-300',
    nudge:
      'Drop your shoulders and unclench your jaw for a second. Anxiety usually comes from worrying about what’s next — try breaking the loop first.',
    ctaLabel: 'Try the Thought Breaker',
    href: '/mental-health#circuit-breaker',
    secondaryLabel: 'Read My Story',
    secondaryHref: '/mental-health#josh-story',
  },
  {
    id: 'empty',
    label: 'Running on Empty',
    sub: 'Flat / low energy',
    accent: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
    nudge:
      'No need to go mad today. Just aim for a couple of easy wins: drink some water, get a decent meal in, and maybe a quick 10-minute move around.',
    ctaLabel: '10-Min Morning Workout',
    href: '/fitness',
    secondaryLabel: 'Cheap Easy Meals',
    secondaryHref: '/diet',
  },
  {
    id: 'steady',
    label: 'Doing Alright',
    sub: 'Steady day',
    accent: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
    nudge:
      'Nice one. On the decent days it’s much easier to prep a few cheap meals and keep a simple routine ticking over.',
    ctaLabel: 'See Budget Meals',
    href: '/diet',
    secondaryLabel: '5 Steps That Helped Me',
    secondaryHref: '/mental-health#step-1',
  },
  {
    id: 'locked',
    label: 'Feeling Good',
    sub: 'Good headspace',
    accent: 'border-orange-500/50 bg-orange-500/10 text-orange-300',
    nudge:
      'Good to hear, mate. Great day to get a workout in — or drop a quick text to a mate you haven’t heard from in a while.',
    ctaLabel: 'Try My Home Routines',
    href: '/fitness',
    actionMate: true,
  },
];

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedMood, setSelectedMood] = useState('stressed');
  const [frownTurned, setFrownTurned] = useState(false);
  const [mateModalOpen, setMateModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const activeMood = CHECK_IN_STATES.find((m) => m.id === selectedMood) || CHECK_IN_STATES[0];

  const sections = [
    {
      num: '01',
      title: 'MENTAL HEALTH',
      icon: Brain,
      description: 'My story, how I dealt with negative thought spirals, and the simple steps that helped get my head straight',
      href: '/mental-health',
      tag: 'My Story • Thought Breaker • 5 Simple Steps',
      iconBg: 'bg-sky-500/15 border-sky-500/30 text-sky-400',
      hoverBorder: 'hover:border-sky-500/50',
      accentText: 'group-hover:text-sky-400',
      btnStyle: 'group-hover:bg-sky-500 group-hover:text-slate-950',
      delay: 'delay-100',
    },
    {
      num: '02',
      title: 'DIET',
      icon: Apple,
      description: 'Cheap, high-protein UK supermarket meals I actually eat — nothing fancy and easy on the wallet',
      href: '/diet',
      tag: 'My Everyday Meals • Aldi & Lidl Budget Ideas',
      iconBg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
      hoverBorder: 'hover:border-emerald-500/50',
      accentText: 'group-hover:text-emerald-400',
      btnStyle: 'group-hover:bg-emerald-500 group-hover:text-slate-950',
      delay: 'delay-200',
    },
    {
      num: '03',
      title: 'FITNESS',
      icon: Dumbbell,
      description: 'Quick home workouts and follow-along videos that helped clear my head — no gym needed',
      href: '/fitness',
      tag: 'BullyJuice Videos • Home Routines & Demos',
      iconBg: 'bg-orange-500/15 border-orange-500/30 text-orange-400',
      hoverBorder: 'hover:border-orange-500/50',
      accentText: 'group-hover:text-orange-400',
      btnStyle: 'group-hover:bg-orange-500 group-hover:text-slate-950',
      delay: 'delay-300',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0C10]">
      {/* Hero Section */}
      <section className="relative hero-gradient overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Editorial Column */}
            <div className={`lg:col-span-7 transition-all duration-700 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
              {/* Interactive Brand Emblem Pill */}
              <div className="inline-flex flex-wrap items-center gap-3 mb-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm">
                  <div className="bg-white/95 p-0.5 rounded-md">
                    <Image
                      src="/tflogo.png"
                      alt="TurnerFrown Logo"
                      width={22}
                      height={22}
                      priority
                      className="rounded block"
                    />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-amber-400 font-semibold">
                    Fitness, Food and Mental Wellbeing
                  </span>
                </div>

                {/* Fun little interactive "Turn the Frown" flip toggle */}
                <button
                  onClick={() => setFrownTurned((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-mono transition-all duration-300 ${frownTurned
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-amber-500/40 hover:text-amber-300'
                    }`}
                  title="Flip the mindset"
                >
                  <span
                    className={`inline-block font-bold text-sm transition-transform duration-500 ${frownTurned ? 'rotate-180 text-emerald-300' : 'rotate-0 text-amber-400'
                      }`}
                  >
                    ︵
                  </span>
                  <span>{frownTurned ? 'Frown Turned ✓' : 'Turn the Frown'}</span>
                </button>
              </div>

              <h1 className="font-display text-6xl sm:text-7xl lg:text-[6.5rem] font-extrabold uppercase leading-[0.9] tracking-tight text-white mb-6">
                TURNER<span className="text-gradient">FROWN</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl mb-8">
                Hi, I&apos;m Josh. I built this site because I know first-hand how rough things can get when your head&apos;s all over the place.
                Everything on here is just what actually helped me get back on my feet — shared in the hope it helps another person out.
                <span className="block mt-2 font-semibold text-white">
                  Nothing fancy. Just honest things that worked for me.
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link href="/mental-health">
                  <Button
                    size="lg"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-base px-8 h-13 py-6 rounded-full shadow-xl shadow-amber-500/20 transform hover:scale-[1.02] transition-all"
                  >
                    Explore the Site
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setMateModalOpen(true)}
                  className="rounded-full border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-amber-500/40 text-white font-semibold px-6 py-6 text-base transition-all"
                >
                  <MessageSquare className="mr-2 w-4 h-4 text-amber-400" />
                  Check In on a Mate
                </Button>
              </div>

              {/* Grounded Trust Strip */}
              <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-amber-400" /> 100% Free &amp; No Sign-Up
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-orange-400" /> Just What Worked For Me
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-sky-400" /> Mindset, Home Workouts &amp; Budget Grub
                </span>
              </div>
            </div>

            {/* Right Interactive Headspace Check-In Widget */}
            <div className={`lg:col-span-5 transition-all duration-700 delay-150 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
              <div className="surface-card rounded-2xl p-6 sm:p-7 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    Quick Check-In
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">Private • Not stored</span>
                </div>

                <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-white mb-1">
                  How&apos;s Your Head Today, Mate?
                </h2>
                <p className="text-sm text-slate-400 mb-5">
                  Pick roughly where you&apos;re at right now and I&apos;ll point you to the most useful bit of the site.
                </p>

                {/* Mood Selector Grid */}
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  {CHECK_IN_STATES.map((mood) => {
                    const active = mood.id === selectedMood;
                    return (
                      <button
                        key={mood.id}
                        onClick={() => setSelectedMood(mood.id)}
                        className={`text-left rounded-xl border p-3 transition-all duration-200 ${active
                          ? mood.accent + ' shadow-lg'
                          : 'border-white/[0.08] bg-[#0B0E14] text-slate-300 hover:border-white/20 hover:bg-white/[0.03]'
                          }`}
                      >
                        <div className="font-semibold text-sm leading-tight">{mood.label}</div>
                        <div className="text-[11px] opacity-75 mt-1 font-mono">{mood.sub}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Tailored Recommendation Panel */}
                <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-4 space-y-4">
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {activeMood.nudge}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Link href={activeMood.href} className="flex-1 min-w-[160px]">
                      <Button className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm h-10">
                        {activeMood.ctaLabel}
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                      </Button>
                    </Link>
                    {activeMood.actionMate ? (
                      <Button
                        variant="outline"
                        onClick={() => setMateModalOpen(true)}
                        className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm h-10"
                      >
                        <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                        Text a Mate
                      </Button>
                    ) : (
                      activeMood.secondaryHref && (
                        <Link href={activeMood.secondaryHref}>
                          <Button
                            variant="outline"
                            className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 text-xs sm:text-sm h-10"
                          >
                            {activeMood.secondaryLabel}
                          </Button>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Pillars Section */}
      <section className="py-20 lg:py-28 relative">
        <div className="container mx-auto px-4">
          <div className={`max-w-3xl mb-14 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400 block mb-3">
              The Basics
            </span>
            <h2 className="font-display text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white mb-4">
              What Helped Me <span className="text-gradient">The Most</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              These are the main three areas that helped me the most when I was going through tough times.
              Have a look around and take whatever feels useful to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {sections.map((section) => {
              const IconComponent = section.icon;
              return (
                <Link key={section.title} href={section.href} className="block h-full">
                  <div
                    className={`group surface-card rounded-2xl p-8 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${section.hoverBorder} ${isVisible ? `animate-slide-up ${section.delay}` : 'opacity-0'
                      }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${section.iconBg}`}>
                          <IconComponent className="w-7 h-7" />
                        </div>
                        <span className="font-display text-5xl font-extrabold text-white/[0.07] group-hover:text-white/15 transition-colors">
                          {section.num}
                        </span>
                      </div>

                      <h3 className={`font-display text-3xl font-extrabold uppercase tracking-wide text-white mb-3 transition-colors ${section.accentText}`}>
                        {section.title}
                      </h3>

                      <p className="text-slate-400 leading-relaxed mb-6">
                        {section.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="text-[11px] font-mono text-slate-500 border-t border-white/[0.07] pt-4">
                        {section.tag}
                      </div>
                      <div
                        className={`w-full inline-flex items-center justify-between px-5 py-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-white font-semibold text-sm transition-all duration-300 ${section.btnStyle}`}
                      >
                        <span>Explore {section.title}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action / Brotherhood Monolith */}
      <section className="py-16 lg:py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#141923] via-[#10141C] to-[#0B0D12] p-8 sm:p-12 lg:p-16 overflow-hidden">
            <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
            <div className="absolute -right-24 -top-24 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-400 mb-3">
                  <Zap className="w-3.5 h-3.5" />
                  Get Involved
                </span>
                <h2 className="font-display text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white mb-4">
                  Start Where You Are
                </h2>
                <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                  You don&apos;t need to sort everything overnight. I&apos;ve been right where you might be now,
                  and taking a couple of small steps made a massive difference for me.
                  Have a look around, take what helps, and pass it on to a mate if you think he could use it.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link href="/events" className="w-full">
                  <Button
                    size="lg"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-6 rounded-xl shadow-lg shadow-amber-500/20 text-base"
                  >
                    <Calendar className="mr-2 w-5 h-5" />
                    Upcoming Events
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setMateModalOpen(true)}
                  className="w-full border-white/15 bg-white/[0.04] hover:bg-white/10 text-white font-semibold py-6 rounded-xl text-base"
                >
                  <MessageSquare className="mr-2 w-5 h-5 text-amber-400" />
                  Share With a Mate
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MateCheckInModal
        isOpen={mateModalOpen}
        onClose={() => setMateModalOpen(false)}
        initialTab="mate"
      />
    </div>
  );
}
