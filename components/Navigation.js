'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Fitness', href: '/fitness' },
  { name: 'Diet', href: '/diet' },
  { name: 'Mental Health', href: '/mental-health' },
  { name: 'Events', href: '/events' }
];

const getColorScheme = (pathname) => {
  switch (pathname) {
    case '/':
      return {
        bg: 'bg-black',
        hover: 'hover:text-gray-200',
        border: 'border-gray-700',
      };
    case '/fitness':
      return {
        bg: 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500',
        hover: 'hover:text-yellow-100',
        border: 'border-yellow-200/50',
      };
    case '/diet':
      return {
        bg: 'bg-gradient-to-r from-green-600 to-blue-600',
        hover: 'hover:text-green-100',
        border: 'border-green-200/50',
      };
    case '/mental-health':
      return {
        bg: 'bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600',
        hover: 'hover:text-purple-100',
        border: 'border-purple-200/50',
      };
    case '/events':
      return {
        bg: 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600',
        hover: 'hover:text-indigo-100',
        border: 'border-indigo-200/50',
      };
    default:
      return {
        bg: 'bg-gradient-to-r from-purple-600 to-blue-600',
        hover: 'hover:text-purple-100',
        border: 'border-purple-200/50',
      };
  }
};

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const colors = getColorScheme(pathname);

  return (
    <nav className={`${colors.bg} text-white shadow-lg sticky top-0 z-50`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <Image
              src="/tflogo.png"
              alt="Turner Frown Logo"
              width={50}
              height={50}
              className="rounded group-hover:rotate-12 transition-transform duration-300"
            />
            <span className="text-2xl font-bold text-gradient">TURNER FROWN</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`font-semibold transition-colors duration-200 ${colors.hover} ${
                  pathname === item.href ? 'text-white underline underline-offset-8' : 'text-white/90'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/mental-health">
              <Button className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2 rounded-full border border-white/40">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className={`md:hidden py-4 border-t ${colors.border}`}>
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-semibold py-2 transition-colors duration-200 ${colors.hover} ${
                    pathname === item.href ? 'text-white underline underline-offset-4' : 'text-white/90'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link href="/mental-health" onClick={() => setIsOpen(false)}>
                <Button className="bg-white/20 hover:bg-white/30 text-white font-semibold py-2 rounded-full mt-4 border border-white/40">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
