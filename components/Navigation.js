'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X, MessageSquare, ArrowUpRight } from 'lucide-react';
import MateCheckInModal from '@/components/MateCheckInModal';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Mental Health', href: '/mental-health' },
  { name: 'Fitness', href: '/fitness' },
  { name: 'Diet', href: '/diet' },
  { name: 'Events', href: '/events' },
];

const getAccentBar = (pathname) => {
  switch (pathname) {
    case '/fitness':
      return {
        line: 'from-amber-400 via-orange-500 to-red-500',
        active: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
        dot: 'bg-orange-400',
      };
    case '/diet':
      return {
        line: 'from-emerald-400 via-teal-500 to-amber-400',
        active: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
        dot: 'bg-emerald-400',
      };
    case '/mental-health':
      return {
        line: 'from-sky-400 via-blue-500 to-amber-400',
        active: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
        dot: 'bg-sky-400',
      };
    case '/events':
      return {
        line: 'from-amber-400 via-amber-500 to-orange-500',
        active: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        dot: 'bg-amber-400',
      };
    default:
      return {
        line: 'from-amber-400 via-amber-500 to-sky-500',
        active: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        dot: 'bg-amber-400',
      };
  }
};

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [mateModalOpen, setMateModalOpen] = useState(false);
  const pathname = usePathname();
  const accent = getAccentBar(pathname);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#0A0C10]/85 backdrop-blur-xl border-b border-white/[0.08]">
        {/* Dynamic subtle page accent strip */}
        <div className={`h-[2px] w-full bg-gradient-to-r ${accent.line}`} />

        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo Lockup */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative bg-white/95 p-1 rounded-xl shadow-md ring-1 ring-white/20 group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
                <Image
                  src="/tflogo.png"
                  alt="TurnerFrown Logo"
                  width={36}
                  height={36}
                  className="rounded-lg block"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-wider text-white group-hover:text-amber-400 transition-colors">
                  TURNER<span className="text-gradient">FROWN</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400 mt-0.5 hidden sm:block">
                  Men&apos;s Wellbeing • UK
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1.5 bg-[#12161D]/80 border border-white/[0.07] rounded-full px-2 py-1.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href} aria-current={isActive ? 'page' : undefined}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
                      isActive
                        ? accent.active
                        : 'border-transparent text-slate-300 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMateModalOpen(true)}
                className="rounded-full border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-amber-500/40 text-slate-200 hover:text-white font-semibold px-4 h-9 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-2 text-amber-400" />
                Text a Mate
              </Button>
              <Button asChild
                  size="sm"
                  className="rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 h-9 shadow-lg shadow-amber-500/15 transition-all"
                >
                <Link href="/mental-health">
                  Get Started
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setMateModalOpen(true)}
                className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-amber-400 hover:bg-white/10"
                aria-label="Check in on a mate"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
              <button
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="max-h-[70dvh] overflow-y-auto lg:hidden py-4 border-t border-white/10 animate-fade-in">
              <div className="flex flex-col space-y-1.5">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href} aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl font-semibold transition-all border ${
                        isActive
                          ? accent.active
                          : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      <span>{item.name}</span>
                      {isActive && <span className={`w-2 h-2 rounded-full ${accent.dot}`} />}
                    </Link>
                  );
                })}
                <div className="grid grid-cols-2 gap-2 pt-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsOpen(false);
                      setMateModalOpen(true);
                    }}
                    className="rounded-xl border-white/15 bg-white/5 text-white font-semibold"
                  >
                    <MessageSquare className="w-4 h-4 mr-2 text-amber-400" />
                    Text a Mate
                  </Button>
                  <Button asChild className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                    <Link href="/mental-health" onClick={() => setIsOpen(false)}>
                      Get Started
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <MateCheckInModal
        isOpen={mateModalOpen}
        onClose={() => setMateModalOpen(false)}
        initialTab="mate"
      />
    </>
  );
}
