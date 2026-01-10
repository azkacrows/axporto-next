/**
 * Metadata library barrel export
 * Central export point for all metadata utilities
 * Following Next.js 16 best practices for SEO optimization
 */

// Configuration exports
export {
    siteConfig,
    socialLinks,
    openGraphConfig,
    twitterConfig,
    robotsConfig,
    verificationConfig,
    localeOgImages,
    getAlternateUrls,
    getCanonicalUrl,
    iconsConfig,
    structuredDataConfig,
} from './config';

// Viewport exports (separated as per Next.js 16 best practices)
export { viewport } from './viewport';

// Generator exports
export {
    generateLayoutMetadata,
    generatePersonJsonLd,
    generateWebsiteJsonLd,
    generateBreadcrumbJsonLd,
    generateProjectsMetadata,
    generateExperiencesMetadata,
    generateCertificatesMetadata,
    getOpenGraphLocale,
} from './generators';

// Messages exports
export { getMetadataMessages, getMetadataMessagesSync, type MetadataMessages } from './messages';
