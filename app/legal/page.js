import { pageMetadata } from '@/lib/metadata';
import { contactEmail } from '@/lib/site';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Cookie, FileText, AlertTriangle, Info } from 'lucide-react';

export const metadata = pageMetadata('/legal');

export default function Legal() {

  return (
    <div className="min-h-screen bg-[#0A0C10] text-slate-200">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <Button asChild variant="ghost" className="mb-4 text-slate-300 hover:text-white hover:bg-white/10">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          <div className="transition-all duration-700 animate-fade-in">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">
              Transparency
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-extrabold uppercase mb-3 text-white">
              Legal <span className="text-gradient">Information</span>
            </h1>
            <p className="text-lg text-slate-400">
              Important legal information about Turner Frown
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Important Notice */}
          <div className="rounded-2xl border border-red-500/35 bg-red-500/10 p-6 sm:p-7 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-red-300">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              CRITICAL DISCLAIMER
            </h2>
            <p className="text-red-200 font-semibold text-lg">
              Turner Frown is NOT a medical, mental health, or fitness professional service.
            </p>
            <div className="space-y-2 text-sm sm:text-base text-red-100/90">
              <p>
                <strong className="text-white">What we are:</strong> A personal platform sharing Josh&apos;s experiences and journey
              </p>
              <p>
                <strong className="text-white">What we are NOT:</strong> Medical professionals, therapists, or certified trainers
              </p>
              <p>
                <strong className="text-white">Our content:</strong> Personal experiences that may help inspire others
              </p>
              <p>
                <strong className="text-white">Your responsibility:</strong> Use common sense and consult professionals when needed
              </p>
            </div>
          </div>

          {/* Legal Documents Overview */}
          <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
              <FileText className="h-5 w-5 text-sky-400" />
              Legal Documents
            </h2>
            <p className="text-slate-300">
              These pages explain how this personal blog works, how to contact us, and the limits of its content.
            </p>

            <div className="grid md:grid-cols-3 gap-4 pt-2">
              <Link href="/privacy-policy">
                <div className="rounded-xl border border-sky-500/25 bg-[#0B0E14] hover:border-sky-500/60 p-5 text-center transition-all cursor-pointer h-full">
                  <Shield className="h-8 w-8 text-sky-400 mx-auto mb-2.5" />
                  <h3 className="font-semibold text-white">Privacy Policy</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    How we protect and handle your personal information
                  </p>
                </div>
              </Link>

              <Link href="/cookie-policy">
                <div className="rounded-xl border border-amber-500/25 bg-[#0B0E14] hover:border-amber-500/60 p-5 text-center transition-all cursor-pointer h-full">
                  <Cookie className="h-8 w-8 text-amber-400 mx-auto mb-2.5" />
                  <h3 className="font-semibold text-white">Cookie Policy</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Browser storage and optional video players
                  </p>
                </div>
              </Link>

              <Link href="/terms-and-conditions">
                <div className="rounded-xl border border-emerald-500/25 bg-[#0B0E14] hover:border-emerald-500/60 p-5 text-center transition-all cursor-pointer h-full">
                  <FileText className="h-8 w-8 text-emerald-400 mx-auto mb-2.5" />
                  <h3 className="font-semibold text-white">Terms &amp; Conditions</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Rules and guidelines for using our website
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Key Legal Points */}
          <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-2xl font-bold uppercase text-white">Key Legal Points</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-emerald-500 pl-4 py-1">
                <h3 className="font-semibold text-emerald-300">What This Site Covers</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-300 text-sm ml-2 mt-2">
                  <li>Explain the data and browser storage this site currently uses</li>
                  <li>Provide clear disclaimers about our limitations</li>
                  <li>Respect user privacy and cookie preferences</li>
                  <li>Offer transparent information about our services</li>
                  <li>Link to the relevant policies in one place</li>
                </ul>
              </div>

              <div className="border-l-4 border-amber-500 pl-4 py-1">
                <h3 className="font-semibold text-amber-300">What You Should Know</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-300 text-sm ml-2 mt-2">
                  <li>All content is based on personal experience and opinion, not professional advice</li>
                  <li>We encourage you to use common sense and seek professional help</li>
                  <li>Results may vary - what worked for Josh may not work for everyone</li>
                  <li>Mental health content and interactive reset tools are inspirational, not therapeutic or clinical</li>
                  <li>Fitness routines, animated form clips and diet/budget calculators are anecdotal estimates — always check food allergens and work safely within your own physical limits</li>
                </ul>
              </div>

              <div className="border-l-4 border-red-500 pl-4 py-1">
                <h3 className="font-semibold text-red-300">What This Site Is Not</h3>
                <ul className="list-disc list-inside space-y-1 text-slate-300 text-sm ml-2 mt-2">
                  <li>Medical professionals or healthcare providers</li>
                  <li>Licensed therapists or mental health counselors</li>
                  <li>Certified personal trainers or nutritionists</li>
                  <li>A substitute for professional medical advice</li>
                  <li>A service that monitors messages or responds to emergencies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* User Responsibilities */}
          <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-white">
              Your Responsibilities as a User
            </h2>
            <p className="text-slate-300">
              By using Turner Frown, you acknowledge and agree to the following responsibilities:
            </p>

            <div className="grid md:grid-cols-2 gap-6 pt-1">
              <div className="space-y-2">
                <h3 className="font-semibold text-sky-300">Health &amp; Safety</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-300 ml-2">
                  <li>Consult healthcare professionals for medical concerns</li>
                  <li>Use common sense when applying any advice</li>
                  <li>Stop any activity that causes pain or discomfort</li>
                  <li>Seek emergency help for mental health crises</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-amber-300">Legal &amp; Ethical</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-300 ml-2">
                  <li>Respect our intellectual property rights</li>
                  <li>Use the website for lawful purposes only</li>
                  <li>Be respectful in any interactions</li>
                  <li>Report any concerns or issues</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Crisis Resources */}
          <div className="rounded-2xl border border-red-500/35 bg-red-500/10 p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-red-300">
              Mental Health Crisis Resources
            </h2>
            <p className="text-red-100 font-semibold">
              If someone is in immediate danger in the UK, call <a className="underline" href="tel:999">999</a> or go to A&amp;E. Do not wait for a reply from Josh.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#0B0E14]/80 border border-red-500/20 p-4 space-y-2">
                <h3 className="font-semibold text-red-300">Emergency Services</h3>
                <ul className="space-y-1 text-sm text-slate-200 font-mono">
                  <li><strong className="text-white">999</strong> - Emergency services</li>
                  <li><strong className="text-white">111</strong> - NHS urgent help (England)</li>
                  <li><strong className="text-white">112</strong> - European emergency number</li>
                </ul>
              </div>

              <div className="rounded-xl bg-[#0B0E14]/80 border border-red-500/20 p-4 space-y-2">
                <h3 className="font-semibold text-red-300">Mental Health Helplines</h3>
                <ul className="space-y-1 text-sm text-slate-200 font-mono">
                  <li><strong className="text-white">116 123</strong> - Samaritans (24/7)</li>
                  <li><strong className="text-white">0800 1111</strong> - Childline</li>
                  <li><strong className="text-white">0800 58 58 58</strong> - CALM (5pm-midnight)</li>
                </ul>
              </div>
            </div>

            <p className="text-sm text-red-200/90">
              <strong className="text-white">Remember:</strong> Turner Frown is not a crisis service. For immediate help,
              contact the resources above or visit your nearest A&amp;E department.
            </p>
          </div>

          {/* Contact Information */}
          <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase text-white">
              <Info className="h-5 w-5 text-sky-400" />
              Contact &amp; Support
            </h2>
            <p className="text-slate-300">
              If you have questions about our legal documents or need clarification on any points,
              please contact us:
            </p>

            <div className="bg-[#0B0E14] border border-white/10 p-4 rounded-xl text-sm space-y-1">
              <p><strong className="text-white">Contact:</strong> Josh (Turner Frown)</p>
              <p>
                <strong className="text-white">Email:</strong>{' '}
                <a className="text-amber-400 underline underline-offset-2" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </p>
              <p><strong className="text-white">Website:</strong> turnerfrown.co.uk</p>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-white">For Legal Matters:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-slate-300 ml-2">
                <li>Describe the issue without sharing medical or sensitive details</li>
                <li>Include relevant dates and specific issues</li>
                <li>Allow reasonable time for response</li>
                <li>Consider seeking independent legal advice if needed</li>
              </ul>
            </div>
          </div>

          {/* Footer Links */}
          <div className="text-center py-6 space-y-4">
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10 text-white rounded-xl">
                <Link href="/privacy-policy">
                  Privacy Policy
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10 text-white rounded-xl">
                <Link href="/cookie-policy">
                  Cookie Policy
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5 hover:bg-white/10 text-white rounded-xl">
                <Link href="/terms-and-conditions">
                  Terms &amp; Conditions
                </Link>
              </Button>
            </div>
            <div>
              <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-full px-8">
                <Link href="/">
                  Return to Turner Frown
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
