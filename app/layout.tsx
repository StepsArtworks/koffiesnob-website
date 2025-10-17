import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { WhatsAppFloatingButton } from '@/components/whatsapp-floating-button';
import { JsonLdSchema } from '@/components/json-ld-schema';
import { siteConfig } from '@/lib/siteConfig';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${siteConfig.brand} - Mobile Coffee Solutions`,
  description: 'Mobile coffee trailer bringing barista-quality coffee to running clubs, sports events, weddings, and more in Gauteng, Roodepoort.',
  keywords: 'mobile coffee, coffee trailer, running club coffee, event catering, Gauteng, Roodepoort',
  openGraph: {
    title: `${siteConfig.brand}`,
    description: 'Mobile coffee solutions for events and running clubs',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <JsonLdSchema />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
