'use client';

import Link from 'next/link';
import { ArrowLeft, Mail, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const updated = '20 July 2026';

export default function PrivacyPolicy() {
  return <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white"><div className="container mx-auto max-w-4xl px-4 py-8 space-y-6">
    <Link href="/"><Button variant="ghost"><ArrowLeft className="mr-2 h-4 w-4" />Back to Home</Button></Link>
    <header><h1 className="text-4xl font-bold text-gradient">Privacy Policy</h1><p className="mt-2 text-gray-600">Last updated: {updated}</p></header>
    <Card><CardHeader><CardTitle className="flex gap-2"><Shield className="text-blue-600" />Who we are</CardTitle></CardHeader><CardContent className="space-y-3"><p>Turner Frown is a free personal blog, operated by Josh, sharing personal experiences of fitness, food and mental wellbeing. For UK data-protection purposes, Josh trading as Turner Frown is the controller for personal information described below.</p><p>Contact: <a className="text-blue-700 underline" href="mailto:josh@turnerfrown.co.uk">josh@turnerfrown.co.uk</a>.</p></CardContent></Card>
    <Card><CardHeader><CardTitle>What we collect and why</CardTitle></CardHeader><CardContent className="space-y-3"><p>The website has no accounts, contact forms, newsletter, payments or analytics service.</p><ul className="list-disc space-y-2 pl-5"><li>If you email us, we receive the name, email address and message you choose to send. We use this only to read, reply to and manage that correspondence.</li><li>Our hosting and email providers may process limited technical information, such as IP address and server logs, to deliver, secure and troubleshoot their services.</li><li>If you choose to play an embedded YouTube video, YouTube may process information under its own privacy policy.</li></ul><p>We do not sell personal information or use it for advertising.</p></CardContent></Card>
    <Card><CardHeader><CardTitle>Lawful basis, sharing and retention</CardTitle></CardHeader><CardContent className="space-y-3"><p>We rely on legitimate interests to operate, secure and respond to messages about this free website. We share data only where necessary with service providers that run the site or email service, or where required by law.</p><p>Email correspondence is normally deleted within 12 months after the last contact unless it is needed longer for a legal issue. Technical logs are kept according to the relevant provider&apos;s retention settings.</p><p>Some providers, including YouTube when you choose to play a video, may process data outside the UK. Their own policies explain their safeguards and handling.</p></CardContent></Card>
    <Card><CardHeader><CardTitle>Cookies and local storage</CardTitle></CardHeader><CardContent><p>This site stores a single local setting to remember that you have seen the privacy notice. It does not currently use analytics or advertising cookies. See the <Link href="/cookie-policy" className="text-blue-700 underline">Cookie Policy</Link> for details.</p></CardContent></Card>
    <Card><CardHeader><CardTitle>Your rights</CardTitle></CardHeader><CardContent className="space-y-3"><p>Depending on the circumstances, you may ask to access, correct, delete, restrict or object to use of your personal information, or ask for a portable copy. Email us to make a request.</p><p><strong>Right to object:</strong> you may object at any time to processing based on legitimate interests. You can also complain to the <a className="text-blue-700 underline" href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">Information Commissioner&apos;s Office</a>.</p></CardContent></Card>
    <Card><CardHeader><CardTitle className="flex gap-2"><Mail className="text-blue-600" />Changes</CardTitle></CardHeader><CardContent><p>We may update this notice when the website changes. The current version will always appear on this page with its revision date.</p></CardContent></Card>
  </div></div>;
}
