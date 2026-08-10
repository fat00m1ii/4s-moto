import type { Metadata, Viewport } from 'next';
import { Oswald, Archivo } from 'next/font/google';
import './globals.css';
import './components.css';
import SmoothScroll from '@/components/SmoothScroll';
import Nav from '@/components/Nav';

const display = Oswald({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Archivo({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '4s.moto — Motocross rentals, training & memberships · Dubai',
  description:
    'Ride the Dubai desert with 4s.moto. Motocross bike rentals, professional coaching and monthly memberships at Al Hebab, Dubai. Bike and full safety gear included.',
  metadataBase: new URL('https://4s-moto.vercel.app'),
  openGraph: {
    title: '4s.moto — Ride the Dubai desert',
    description: 'Motocross rentals, training & memberships at Al Hebab, Dubai. Bike and full gear included.',
    images: ['/assets/desert-desktop.jpg'],
    type: 'website',
  },
  icons: { icon: '/assets/logo.jpg' },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="sandglow" aria-hidden />
        <div className="grain" aria-hidden />
        <Nav />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
