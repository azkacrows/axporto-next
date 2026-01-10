import type { MetadataRoute } from 'next';
import { locales } from '@/types/intl/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://axell.my.id';
    const currentDate = new Date();

    const routes = [
        { path: '', priority: 1.0, changeFrequency: 'daily' as const },
        { path: '/projects', priority: 0.9, changeFrequency: 'weekly' as const },
        { path: '/experiences', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/certificates', priority: 0.7, changeFrequency: 'weekly' as const },
    ];

    const sitemapEntries: MetadataRoute.Sitemap = [];

    for (const locale of locales) {
        for (const route of routes) {
            sitemapEntries.push({
                url: `${baseUrl}/${locale}${route.path}`,
                lastModified: currentDate,
                changeFrequency: route.changeFrequency,
                priority: route.priority,
            });
        }
    }

    return sitemapEntries;
}
