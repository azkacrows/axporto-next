'use client';
export default function imageLoader({
    src,
    width: _width,
    quality: _quality,
}: {
    src: string;
    width: number;
    quality?: number;
}) {
    // If it's already a full URL (Google Drive thumbnail), return as-is
    if (src.startsWith('http://') || src.startsWith('https://')) {
        return src;
    }

    // For local images, return the path
    return src;
}
