import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { defaultLocale, locales, type Locale, type LayoutProps } from '@/types';
import { LocaleDocument } from '@/components/layouts/LocaleDocument';
import { viewport, generateLayoutMetadata } from '@/lib/metadata';

export { viewport };

const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;

    return generateLayoutMetadata(locale as Locale);
}

export function generateStaticParams() {
    return prefixedLocales.map((locale) => ({ locale }));
}

export default async function PrefixedLocaleLayout({ children, params }: LayoutProps) {
    const { locale } = await params;

    if (!prefixedLocales.includes(locale as Locale)) {
        notFound();
    }

    setRequestLocale(locale);

    return <LocaleDocument locale={locale as Locale}>{children}</LocaleDocument>;
}
