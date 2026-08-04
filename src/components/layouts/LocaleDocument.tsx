import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Inter } from 'next/font/google';
import type { Locale } from '@/types';
import NavBar from '@/components/layouts/Navbar';
import Footer from '@/components/layouts/Footer';
import { Toaster } from '@/components/ui';
import { generatePersonJsonLd, generateWebsiteJsonLd } from '@/lib/metadata';
import '@/app/styles/globals.css';

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin'],
    fallback: ['system-ui', 'arial', 'Helvetica', 'sans-serif'],
    display: 'swap',
    preload: true,
});

export async function LocaleDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
    const messages = await getMessages();

    return (
        <html lang={locale}>
            <body className={inter.variable} suppressHydrationWarning>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(generatePersonJsonLd(locale)),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(generateWebsiteJsonLd(locale)),
                    }}
                />
                <NextIntlClientProvider
                    messages={messages}
                    locale={locale}
                    timeZone="UTC"
                    now={new Date()}
                >
                    <NavBar />
                    {children}
                    <Footer />
                    <Toaster closeButton />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
