import { defaultLocale, type Locale } from '@/types';

/**
 * Site metadata configuration
 * Central source of truth for all metadata across the application
 * Following Next.js 16 best practices for SEO optimization
 */

export const siteConfig = {
    name: 'Muhammad Jamal Luthfi',
    applicationName: 'Jamal Portfolio',
    description:
        'Fullstack developer based in Jombang, Indonesia. Building fast, accessible web experiences with React, Next.js, TypeScript and Vue.',
    url: 'https://axell.my.id',
    author: {
        name: 'Muhammad Jamal Luthfi',
        email: 'jamal.luthfi121@gmail.com',
        url: 'https://axell.my.id',
        jobTitle: 'Fullstack Developer',
        image: {
            url: '/assets/Profile.png',
            width: 325,
            height: 378,
        },
    },
    keywords: [
        'Muhammad Jamal Luthfi',
        'Jamal Luthfi',
        'fullstack developer',
        'frontend developer',
        'web development',
        'react developer',
        'next.js developer',
        'vue developer',
        'nuxt',
        'typescript',
        'javascript',
        'node.js',
        'golang',
        'php',
        'mysql',
        'tailwind css',
        'responsive design',
        'web performance',
        'manual testing',
        'playwright',
        'cypress',
        'portfolio',
        'jombang',
        'east java',
        'indonesia',
        'remote developer',
    ],
    creator: 'Muhammad Jamal Luthfi',
    publisher: 'Muhammad Jamal Luthfi',
    category: 'technology',
    classification: 'Personal Portfolio Website',
};

export const socialLinks = {
    twitter: 'https://twitter.com/azkacrows',
    github: 'https://github.com/azkacrows',
    linkedin: 'https://www.linkedin.com/in/muhammad-jamal-luthfi',
    email: 'jamal.luthfi121@gmail.com',
} as const;

const defaultOgImage = '/og-images/ogp-en.png';

export const openGraphConfig = {
    type: 'website',
    siteName: siteConfig.name,
    locale: 'en_US',
    images: {
        default: defaultOgImage,
        width: 1200,
        height: 630,
        alt: siteConfig.description,
    },
} as const;

export const twitterConfig = {
    card: 'summary_large_image',
    site: '@azkacrows',
    creator: '@azkacrows',
} as const;

export const robotsConfig = {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
    },
} as const;

export const verificationConfig = {
    // google: "",
    yandex: '5625ce4a06426a9a',
    bing: 'e5de2660848040178c679c2d2b561a0a',
} as const;

/**
 * Locale-specific OpenGraph image paths
 */
export const localeOgImages: Record<Locale, string> = {
    en: defaultOgImage,
    id: defaultOgImage,
    ja: defaultOgImage,
};

/**
 * Locale-specific alternate URLs
 */
export function getAlternateUrls(path: string = ''): Record<Locale | 'x-default', string> {
    return {
        en: getCanonicalUrl('en', path),
        id: getCanonicalUrl('id', path),
        ja: getCanonicalUrl('ja', path),
        'x-default': getCanonicalUrl(defaultLocale, path),
    };
}

/**
 * Get canonical URL for a given path and locale
 */
export function getCanonicalUrl(locale: Locale, path: string = ''): string {
    const prefix = locale === defaultLocale ? '' : `/${locale}`;
    return `${siteConfig.url}${prefix}${path}/`;
}

/**
 * Structured data configuration for JSON-LD
 */
export const structuredDataConfig = {
    '@context': 'https://schema.org',
    organization: {
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/assets/icon.png`,
    },
} as const;

/**
 * Icons configuration
 */
export const iconsConfig = {
    icon: [
        { url: '/assets/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/assets/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/assets/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
        {
            rel: 'android-chrome',
            url: '/assets/icons/android-chrome-192x192.png',
            sizes: '192x192',
            type: 'image/png',
        },
        {
            rel: 'android-chrome',
            url: '/assets/icons/android-chrome-512x512.png',
            sizes: '512x512',
            type: 'image/png',
        },
    ],
};
