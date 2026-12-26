import { siteUrl } from './site';

const pages = {
  '/': [
    "TurnerFrown | Men's Mental Health, Home Fitness & Food",
    "Josh shares his experience of anxiety, simple home workouts and budget meals. Try a private check-in, practise breathing or send a message to a mate.",
  ],
  '/mental-health': [
    "Men's Mental Health | Josh's Story & Check-In Tools",
    "Read Josh's experience of anxiety, try a breathing timer and work through five steps that helped him. Find UK support if you need someone to talk to.",
  ],
  '/fitness': [
    'Home Workouts, Exercise Demos & Rest Timer',
    "Explore Josh's home routines with eight animated exercise guides, a session clock and a rest timer. Choose a follow-along video or train at your own pace.",
  ],
  '/diet': [
    'Budget Meals & UK Meal Cost Calculator',
    "Browse Josh's everyday meals, compare estimated UK costs and nutrition per serving, and copy a shopping list for the meals you choose.",
  ],
  '/events': [
    "Men's Wellbeing Events & Meetup Ideas",
    'Explore proposed UK walks, online sessions and meetups for men. Share your preferred activity or suggest a city directly to Josh.',
  ],
  '/legal': [
    'Health Disclaimer & Legal Information',
    'Understand the limits of this personal blog and its interactive tools. Find UK support, contact details, website terms and privacy information.',
  ],
  '/privacy-policy': [
    'Privacy Policy',
    'Learn how TurnerFrown handles email, technical logs and browser-only check-ins, how sharing works and how to exercise your data protection rights.',
  ],
  '/cookie-policy': [
    'Cookie & Browser Storage Policy',
    'Learn about temporary browser data, external services and the choices you have before loading a YouTube workout on TurnerFrown.',
  ],
  '/terms-and-conditions': [
    'Website Terms & Conditions',
    'Read the terms for using TurnerFrown, including health and safety information, content sharing, external links and how to contact Josh.',
  ],
};

export const pagePaths = Object.keys(pages);

export function pageMetadata(path) {
  const [heading, description] = pages[path];
  const title = path === '/' ? heading : `${heading} | TurnerFrown`;
  const url = new URL(path, siteUrl).href;
  const image = { url: '/tflogo.png', width: 1024, height: 1024, alt: 'TurnerFrown logo' };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'TurnerFrown', locale: 'en_GB', images: [image] },
    twitter: { card: 'summary', title, description, images: [image] },
  };
}
