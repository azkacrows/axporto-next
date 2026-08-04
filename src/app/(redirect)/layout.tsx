import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import '@/app/styles/globals.css';

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin'],
    fallback: ['system-ui', 'arial', 'Helvetica', 'sans-serif'],
    display: 'swap',
    preload: true,
});

export default function RedirectLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={inter.variable} suppressHydrationWarning>
            <body suppressHydrationWarning>{children}</body>
        </html>
    );
}
