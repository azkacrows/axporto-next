import { generateLayoutMetadata } from '@/lib/metadata';
import { viewport } from '@/lib/metadata';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { MessageScreen } from '@/components/layouts/MessageScreen';
import { defaultLocale } from '@/types';
import './styles/globals.css';

export { viewport };

export async function generateMetadata(): Promise<Metadata> {
    const baseMetadata = await generateLayoutMetadata(defaultLocale);
    const { robots, ...rest } = baseMetadata;
    const notFoundTitle = '404 - Page Not Found';

    return {
        ...rest,
        title: notFoundTitle,
        openGraph: rest.openGraph
            ? {
                  ...rest.openGraph,
                  title: notFoundTitle,
              }
            : undefined,
        twitter: rest.twitter
            ? {
                  ...rest.twitter,
                  title: notFoundTitle,
              }
            : undefined,
    };
}

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin'],
    fallback: ['system-ui', 'arial', 'Helvetica', 'sans-serif'],
    display: 'swap',
    preload: true,
});

export default function GlobalNotFound() {
    return (
        <html lang="en" className={inter.variable} suppressHydrationWarning>
            <body suppressHydrationWarning>
                <MessageScreen
                    title="404 — Page Not Found"
                    description="The page you’re looking for seems to have wandered off into the digital void. Let’s get you back on track."
                    actionLabel="Back Home"
                    actionHref="/"
                />
            </body>
        </html>
    );
}
