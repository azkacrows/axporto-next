'use client';

import { useLocale as useNextIntlLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { useTransition } from 'react';
import { type Locale } from '@/types/intl/i18n';

export function useLocale() {
    const locale = useNextIntlLocale() as Locale;
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const switchLocale = (newLocale: Locale) => {
        startTransition(() => {
            router.replace(pathname, { locale: newLocale });
        });
    };

    const getLocalizedPath = (path: string, targetLocale?: Locale) => {
        const localeToUse = targetLocale || locale;
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        // next-intl will handle adding the locale prefix
        return `/${localeToUse}${cleanPath}`;
    };

    const getCurrentPath = () => {
        // pathname from next-intl already excludes the locale
        return pathname;
    };

    return {
        locale,
        switchLocale,
        getLocalizedPath,
        getCurrentPath,
        isPending,
    };
}
