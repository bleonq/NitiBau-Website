import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import CookieBanner from '@/components/CookieConsent';
import { Suspense } from 'react';

const poppins = Poppins({
    weight: '400',
    subsets: ['latin'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Niti Bau GmbH',
    description: 'Bauunternehmen in Schloß Holte-Stukenbrock - Wir sind ein Familienunternehmen mit Jahrzehnten Erfahrung in der deutschen Baunbranche.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <Suspense fallback={null}>
                <GoogleAnalytics GA_MEASUREMENT_ID="G-58TR54XLC5" />
            </Suspense>
            <head>
                <meta name="robots" content="index, follow" />
            </head>
            <body className={poppins.className}>
                <Navbar />
                {children}
                <Footer />
                <CookieBanner />
            </body>
        </html>
    );
}
