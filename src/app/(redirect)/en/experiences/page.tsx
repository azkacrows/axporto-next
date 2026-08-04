import type { Metadata } from 'next';
import { RedirectNotice } from '@/components/layouts/RedirectNotice';
import { getCanonicalUrl } from '@/lib/metadata';
import { defaultLocale } from '@/types';

export const metadata: Metadata = {
    alternates: { canonical: getCanonicalUrl(defaultLocale, '/experiences') },
};

export default function MovedExperiencesPage() {
    return <RedirectNotice to="/experiences/" />;
}
