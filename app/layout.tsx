import type { Metadata } from 'next';
import { Syne, Space_Grotesk } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Maintenance Guru | Smart Security Solutions Dubai',
  description: 'Professional CCTV installation, video intercom, access control, smart door locks, and WiFi networking solutions in Dubai. Get a free quote today.',
  keywords: 'CCTV installation Dubai, security cameras Dubai, access control, smart door locks, WiFi setup, intercom systems Dubai',
  openGraph: {
    title: 'Maintenance Guru | Smart Security Solutions Dubai',
    description: 'Professional CCTV installation, video intercom, access control, and networking solutions in Dubai.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
