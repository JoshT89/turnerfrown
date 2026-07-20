import './globals.css';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Turner Frown - Men\'s Wellness Platform',
  description: 'A free personal blog sharing Josh’s experiences of fitness, food and mental wellbeing.',
  icons: {
    icon: '/tflogo.png',
    apple: '/tflogo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
