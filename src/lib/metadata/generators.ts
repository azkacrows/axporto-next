import type { Metadata } from 'next';
import type { Locale } from '@/types';
import {
    siteConfig,
    openGraphConfig,
    twitterConfig,
    robotsConfig,
    verificationConfig,
    localeOgImages,
    getAlternateUrls,
    getCanonicalUrl,
    iconsConfig,
    socialLinks,
} from './config';
import { getMetadataMessages } from './messages';

/**
 * Generate metadata for the root layout
 * This is the base metadata that applies to all pages
 */
export async function generateLayoutMetadata(locale: Locale): Promise<Metadata> {
    const messages = await getMetadataMessages(locale);
    const canonicalUrl = getCanonicalUrl(locale);
    const alternates = getAlternateUrls();
    const ogImage = localeOgImages[locale];

    return {
        metadataBase: new URL(siteConfig.url),
        title: {
            default: `${siteConfig.author.name} - ${siteConfig.author.jobTitle}`,
            template: `%s | ${siteConfig.author.name}`,
        },
        description: messages.description,
        applicationName: siteConfig.applicationName,
        keywords: siteConfig.keywords,
        authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
        creator: siteConfig.creator,
        publisher: siteConfig.publisher,
        category: siteConfig.category,
        classification: siteConfig.classification,
        alternates: {
            canonical: canonicalUrl,
            languages: alternates,
        },
        openGraph: {
            type: openGraphConfig.type,
            locale: getOpenGraphLocale(locale),
            url: canonicalUrl,
            title: messages.title,
            description: messages.description,
            siteName: openGraphConfig.siteName,
            images: [
                {
                    url: ogImage,
                    width: openGraphConfig.images.width,
                    height: openGraphConfig.images.height,
                    alt: messages.ogImageAlt,
                    type: 'image/svg+xml',
                },
            ],
        },
        twitter: {
            card: twitterConfig.card,
            site: twitterConfig.site,
            creator: twitterConfig.creator,
            title: messages.title,
            description: messages.description,
            images: [{ url: ogImage, alt: messages.ogImageAlt }],
        },
        robots: robotsConfig,
        verification: verificationConfig,
        icons: iconsConfig,
    };
}

/**
 * Generate metadata for projects page
 */
export async function generateProjectsMetadata(locale: Locale): Promise<Metadata> {
    const messages = await getMetadataMessages(locale);
    const projectsMessages = messages.projects;
    const path = '/projects';
    const canonicalUrl = getCanonicalUrl(locale, path);
    const alternates = getAlternateUrls(path);
    const ogImage = localeOgImages[locale];

    return {
        title: projectsMessages.title,
        description: projectsMessages.description,
        alternates: {
            canonical: canonicalUrl,
            languages: alternates,
        },
        openGraph: {
            type: openGraphConfig.type,
            locale: getOpenGraphLocale(locale),
            url: canonicalUrl,
            title: projectsMessages.title,
            description: projectsMessages.description,
            siteName: openGraphConfig.siteName,
            images: [
                {
                    url: ogImage,
                    width: openGraphConfig.images.width,
                    height: openGraphConfig.images.height,
                    alt: projectsMessages.ogImageAlt,
                },
            ],
        },
        twitter: {
            card: twitterConfig.card,
            site: twitterConfig.site,
            creator: twitterConfig.creator,
            title: projectsMessages.title,
            description: projectsMessages.description,
            images: [ogImage],
        },
    };
}

/**
 * Generate metadata for experiences page
 */

export async function generateExperiencesMetadata(locale: Locale): Promise<Metadata> {
    const messages = await getMetadataMessages(locale);
    const experiencesMessages = messages.experiences;
    const path = '/experiences';
    const canonicalUrl = getCanonicalUrl(locale, path);
    const alternates = getAlternateUrls(path);
    const ogImage = localeOgImages[locale];

    return {
        title: experiencesMessages.title,
        description: experiencesMessages.description,
        alternates: {
            canonical: canonicalUrl,
            languages: alternates,
        },
        openGraph: {
            type: openGraphConfig.type,
            locale: getOpenGraphLocale(locale),
            url: canonicalUrl,
            title: experiencesMessages.title,
            description: experiencesMessages.description,
            siteName: openGraphConfig.siteName,
            images: [
                {
                    url: ogImage,
                    width: openGraphConfig.images.width,
                    height: openGraphConfig.images.height,
                    alt: experiencesMessages.ogImageAlt,
                },
            ],
        },
        twitter: {
            card: twitterConfig.card,
            site: twitterConfig.site,
            creator: twitterConfig.creator,
            title: experiencesMessages.title,
            description: experiencesMessages.description,
            images: [ogImage],
        },
    };
}

/**
 * Generate metadata for certificates page
 */

export async function generateCertificatesMetadata(locale: Locale): Promise<Metadata> {
    const messages = await getMetadataMessages(locale);
    const certificatesMessages = messages.certificates;
    const path = '/certificates';
    const canonicalUrl = getCanonicalUrl(locale, path);
    const alternates = getAlternateUrls(path);
    const ogImage = localeOgImages[locale];

    return {
        title: certificatesMessages.title,
        description: certificatesMessages.description,
        alternates: {
            canonical: canonicalUrl,
            languages: alternates,
        },
        openGraph: {
            type: openGraphConfig.type,
            locale: getOpenGraphLocale(locale),
            url: canonicalUrl,
            title: certificatesMessages.title,
            description: certificatesMessages.description,
            siteName: openGraphConfig.siteName,
            images: [
                {
                    url: ogImage,
                    width: openGraphConfig.images.width,
                    height: openGraphConfig.images.height,
                    alt: certificatesMessages.ogImageAlt,
                },
            ],
        },
        twitter: {
            card: twitterConfig.card,
            site: twitterConfig.site,
            creator: twitterConfig.creator,
            title: certificatesMessages.title,
            description: certificatesMessages.description,
            images: [ogImage],
        },
    };
}

/**
 * Helper function to convert locale to OpenGraph locale format
 */
export function getOpenGraphLocale(locale: Locale): string {
    const localeMap: Record<Locale, string> = {
        en: 'en_US',
        id: 'id_ID',
        ja: 'ja_JP',
    };
    return localeMap[locale];
}

/**
 * Generate JSON-LD structured data for person/author
 * Enhanced with more SEO-friendly properties
 * locale - Reserved for future locale-specific customization
 */
export function generatePersonJsonLd(_locale: Locale) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${siteConfig.url}#person`,
        name: siteConfig.author.name,
        url: siteConfig.author.url,
        email: siteConfig.author.email,
        jobTitle: siteConfig.author.jobTitle,
        description: siteConfig.description,
        image: {
            '@type': 'ImageObject',
            url: `${siteConfig.url}${siteConfig.author.image.url}`,
            width: siteConfig.author.image.width,
            height: siteConfig.author.image.height,
        },
        sameAs: [socialLinks.github, socialLinks.linkedin, socialLinks.twitter],
        knowsAbout: [
            'Frontend Development',
            'React',
            'Next.js',
            'TypeScript',
            'Web Performance',
            'UI/UX Design',
        ],
        worksFor: {
            '@type': 'Organization',
            name: siteConfig.name,
        },
    };
}

/**
 * Generate JSON-LD structured data for website
 * Enhanced with breadcrumbs and better SEO properties
 */
export function generateWebsiteJsonLd(locale: Locale) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${siteConfig.url}#website`,
        name: siteConfig.name,
        alternateName: siteConfig.applicationName,
        url: getCanonicalUrl(locale),
        description: siteConfig.description,
        inLanguage: getOpenGraphLocale(locale).replace('_', '-'),
        isPartOf: {
            '@id': `${siteConfig.url}#website`,
        },
        about: {
            '@id': `${siteConfig.url}#person`,
        },
        author: {
            '@id': `${siteConfig.url}#person`,
        },
        creator: {
            '@id': `${siteConfig.url}#person`,
        },
        publisher: {
            '@id': `${siteConfig.url}#person`,
        },
        copyrightHolder: {
            '@id': `${siteConfig.url}#person`,
        },
        copyrightYear: new Date().getFullYear(),
        potentialAction: {
            '@type': 'SearchAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
        },
    };
}

/**
 * Generate JSON-LD structured data for breadcrumbs
 * locale - Reserved for future locale-specific customization
 * items - Array of breadcrumb items with name and url
 */
export function generateBreadcrumbJsonLd(
    _locale: Locale,
    items: Array<{ name: string; url: string }>
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}
