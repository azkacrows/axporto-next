import { generateLayoutMetadata } from '@/lib/metadata';
import { viewport } from '@/lib/metadata';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { Button } from '@/components/ui';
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
                <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 md:px-12">
                    <div className="w-full max-w-300 py-12 flex flex-col items-center">
                        <div className="flex flex-col space-y-6 lg:space-y-8 max-w-122.5">
                            <div className="space-y-4">
                                <h1 className="font-bold text-center uppercase tracking-tight leading-none text-[clamp(3rem,8vw,5rem)]">
                                    404 — Page Not Found
                                </h1>
                                <p className="text-white/70 leading-relaxed text-[clamp(1.125rem,2vw,1.375rem)] text-center">
                                    The page you’re looking for seems to have wandered off into the
                                    digital void. Let’s get you back on track.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-2 items-center justify-center">
                                <Button
                                    asChild
                                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-foreground text-background font-semibold text-md rounded-md transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_0_4px_rgba(255,255,255,0.2)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 min-h-14"
                                >
                                    <Link href="/">Back Home</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </body>
        </html>
    );
}
