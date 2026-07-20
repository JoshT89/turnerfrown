'use client';

import Link from 'next/link';
import { ArrowLeft, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CookiePolicy() {
  return <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white"><div className="container mx-auto max-w-4xl px-4 py-8 space-y-6">
    <Link href="/"><Button variant="ghost"><ArrowLeft className="mr-2 h-4 w-4" />Back to Home</Button></Link>
    <header><h1 className="text-4xl font-bold text-gradient">Cookie Policy</h1><p className="mt-2 text-gray-600">Last updated: 20 July 2026</p></header>
    <Card><CardHeader><CardTitle className="flex gap-2"><Cookie className="text-orange-600" />What this site stores</CardTitle></CardHeader><CardContent className="space-y-3"><p>Turner Frown does not currently use analytics, advertising or marketing cookies.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-2">Storage item</th><th className="p-2">Purpose</th><th className="p-2">Duration</th></tr></thead><tbody><tr className="border-b"><td className="p-2 font-mono">cookie_notice_seen</td><td className="p-2">Remembers that the privacy notice has been dismissed.</td><td className="p-2">Until you clear site data</td></tr></tbody></table></div><p>This is browser local storage, not an analytics cookie, and is used only to remember your choice.</p></CardContent></Card>
    <Card><CardHeader><CardTitle>Third-party content</CardTitle></CardHeader><CardContent className="space-y-3"><p>The fitness page includes YouTube videos. YouTube is loaded only when you choose to play a video. Once loaded, YouTube may set cookies or use similar technologies under its own policies.</p><p>External links, including links to YouTube, Amazon, Instagram and other websites, are not controlled by Turner Frown. Their privacy and cookie practices apply after you leave this site.</p></CardContent></Card>
    <Card><CardHeader><CardTitle>Managing storage</CardTitle></CardHeader><CardContent><p>You can remove the local setting at any time through your browser&apos;s site-data controls. Blocking third-party cookies may affect embedded YouTube content. For privacy questions, email <a className="text-blue-700 underline" href="mailto:josh@turnerfrown.co.uk">josh@turnerfrown.co.uk</a>.</p></CardContent></Card>
  </div></div>;
}
