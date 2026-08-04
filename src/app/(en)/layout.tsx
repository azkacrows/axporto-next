import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { defaultLocale } from '@/types';
import { LocaleDocument } from '@/components/layouts/LocaleDocument';
import { viewport, generateLayoutMetadata } from '@/lib/metadata';

export { viewport };

export async function generateMetadata(): Promise<Metadata> {
    return generateLayoutMetadata(defaultLocale);
}

export default async function EnglishLayout({ children }: { children: ReactNode }) {
    setRequestLocale(defaultLocale);

    return <LocaleDocument locale={defaultLocale}>{children}</LocaleDocument>;
}
