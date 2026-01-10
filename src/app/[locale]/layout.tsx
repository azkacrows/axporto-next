import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Inter } from 'next/font/google';
import { locales, type Locale, type LayoutProps } from '@/types';
import '../styles/globals.css';

import { NavBar, Footer } from '@/components/layouts/';
import { Toaster } from '@/components/ui';
import {
    viewport,
    generateLayoutMetadata,
    generatePersonJsonLd,
    generateWebsiteJsonLd,
} from '@/lib/metadata';

export { viewport };

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin'],
    fallback: ['system-ui', 'arial', 'Helvetica', 'sans-serif'],
    display: 'swap',
    preload: true,
});

// Localized metadata per prefixed route
export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;

    return generateLayoutMetadata(locale as Locale);
}

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: LayoutProps) {
    const { locale } = await params;

    if (!locales.includes(locale as Locale)) {
        notFound();
    }

    setRequestLocale(locale);
    const messages = await getMessages();

    return (
        <html lang={locale}>
            <head>
                {/* Yandex Meta */}
                <meta name="yandex-verification" content="5625ce4a06426a9a" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(generatePersonJsonLd(locale as Locale)),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(generateWebsiteJsonLd(locale as Locale)),
                    }}
                />
            </head>
            <body className={inter.variable} suppressHydrationWarning>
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
