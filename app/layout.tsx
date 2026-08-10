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
  title: '4s.moto — The most extreme road-legal motorcycle ever made',
  description:
    'A landmark moment. Unrestrained technology, three world-firsts never before seen on a production motorbike. 247 hp. 167 kg. 1.48 hp/kg.',
  metadataBase: new URL('https://4s-moto.vercel.app'),
  openGraph: {
    title: '4s.moto — The most extreme road-legal motorcycle ever made',
    description: 'Unrestrained technology. Three world-firsts. 247 hp · 167 kg · 1.48 hp/kg.',
    images: ['/assets/hero-desktop.jpg'],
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
