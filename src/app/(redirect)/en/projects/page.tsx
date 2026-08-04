import type { Metadata } from 'next';
import { RedirectNotice } from '@/components/layouts/RedirectNotice';
import { getCanonicalUrl } from '@/lib/metadata';
import { defaultLocale } from '@/types';

export const metadata: Metadata = {
    alternates: { canonical: getCanonicalUrl(defaultLocale, '/projects') },
};

export default function MovedProjectsPage() {
    return <RedirectNotice to="/projects/" />;
}
