// components/cookiebanner.tsx

'use client';

import Link from 'next/link';
import { getLocalStorage, setLocalStorage } from '@/lib/storageHelper';
import { useState, useEffect } from 'react';
import Paragraph from './ui/Paragraph';
import { Button } from './ui/Button';

// components/cookiebanner.tsx
export default function CookieBanner() {
    const [cookieConsent, setCookieConsent] = useState<boolean>();

    useEffect(() => {
        const storedCookieConsent = getLocalStorage('cookie_consent', null);

        setCookieConsent(storedCookieConsent);
    }, [setCookieConsent]);

    useEffect(() => {
        const newValue = cookieConsent ? 'granted' : 'denied';

        window.gtag('consent', 'update', {
            analytics_storage: newValue,
        });

        setLocalStorage('cookie_consent', cookieConsent);

        console.log('Cookie Consent: ', cookieConsent);
    }, [cookieConsent]);

    return (
        <div
            className={`z-50 my-10 mx-auto max-w-max md:max-w-screen
    fixed bottom-0 left-0 right-0 
    ${cookieConsent != null ? 'hidden' : 'flex'
                }  px-3 md:px-4 py-3 justify-between items-center flex-col sm:flex-row gap-4  
     bg-white rounded-lg shadow-2xl shadow-secondary text-gray-800`}
        >
            <div className="text-left flex flex-col items-start">
                <Paragraph size={'sm'}>
                    Diese Webseite nutzt{' '}
                    <span className="font-bold text-sky-400">cookies</span>.
                </Paragraph>
                <div className="flex items-start justify-center gap-3">
                    <Link
                        href={'/datenschutz'}
                        className="rounded-md hover:underline text-sm"
                        onClick={() => setCookieConsent(false)}
                    >
                        Datenschutzerklärung
                    </Link>
                    <Link
                        href={'/datenschutz'}
                        className="rounded-md hover:underline text-sm"
                        onClick={() => setCookieConsent(false)}
                    >
                        Impressum
                    </Link>
                </div>
            </div>

            <div className="flex gap-2 items-center justify-center">
                <button
                    className="bg-white text-black hover:bg-gray-200 h-10 px-4 py-2 inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => setCookieConsent(false)}
                >
                    Ablehnen
                </button>
                <Button onClick={() => setCookieConsent(true)}>
                    Erlauben
                </Button>
            </div>
        </div>
    );
}
