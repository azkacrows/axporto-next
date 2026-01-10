import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
    output: 'export',
    basePath: '',
    assetPrefix: '',
    trailingSlash: true,
    images: {
        unoptimized: true,
        loader: 'custom',
        loaderFile: './src/lib/image-loader.ts',
    },
    typescript: {
        ignoreBuildErrors: false,
    },
    outputFileTracingIncludes: {
        '/': ['./src/messages/**/*'],
    },
    compiler: {
        styledComponents: {
            ssr: false,
        },
    },
    experimental: {
        globalNotFound: true,
    },
};

export default withNextIntl(nextConfig);
