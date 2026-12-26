import './globals.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { headers } from 'next/headers';
import { pageMetadata } from '@/lib/metadata';
import { siteUrl } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata('/'),
  icons: {
    icon: '/_next/image?url=%2Ftflogo.png&w=64&q=75',
    apple: '/_next/image?url=%2Ftflogo.png&w=256&q=75',
  },
};

export default async function RootLayout({ children }) {
  // Each document must be rendered with its own script nonce.
  const nonce = (await headers()).get('x-nonce');
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TurnerFrown',
    alternateName: 'Turner Frown',
    url: siteUrl + '/',
    inLanguage: 'en-GB',
  };
  return (
    <html lang="en-GB" className="dark">
      <body className="font-sans bg-[#0A0C10] text-[#F4F2ED] min-h-screen flex flex-col">
        <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:p-3 focus:bg-amber-400 focus:text-slate-950">Skip to content</a>
        <Navigation />
        <main id="main" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
