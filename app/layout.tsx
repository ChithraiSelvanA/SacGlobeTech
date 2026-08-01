import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SAC GLOBE TECH | Creators of EdDesk - Modern Software for Education & Businesses',
  description: 'SAC GLOBE TECH creates modern web applications, mobile apps and business software focused on simplicity, performance and long-term scalability. Creators of EdDesk.',
  metadataBase: new URL('https://tech.sacglobe.com'),
  icons: {
    icon: '/sac-logo.png',
    shortcut: '/sac-logo.png',
    apple: '/sac-logo.png',
  },
  alternates: {
    canonical: 'https://tech.sacglobe.com',
  },
  openGraph: {
    title: 'SAC GLOBE TECH | Creators of EdDesk',
    description: 'We build modern web applications, mobile apps and custom business software.',
    url: 'https://tech.sacglobe.com',
    siteName: 'SAC GLOBE TECH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAC GLOBE TECH',
    description: 'Creators of EdDesk. Building Modern Software for Education & Businesses.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white flex flex-col justify-between">
        {children}
      </body>
    </html>
  );
}
