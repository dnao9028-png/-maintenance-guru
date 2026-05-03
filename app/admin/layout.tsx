import type { Metadata } from 'next';
import { Syne, Space_Grotesk } from 'next/font/google';
import '../globals.css';

const syne = Syne({ subsets: ['latin'], variable: '--font-display', weight: ['400','500','600','700','800'] });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-body', weight: ['300','400','500','600'] });

export const metadata: Metadata = {
  title: 'Admin — Maintenance Guru',
  robots: 'noindex, nofollow',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
