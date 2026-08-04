import type { Metadata } from 'next';
import type { Locale, PageProps } from '@/types';
import { generateCertificatesMetadata } from '@/lib/metadata';
import CertificatesComponents from '@/features/certificates/components/CertificatesComponents';
import certList from '@/data/certList.json';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    return generateCertificatesMetadata(locale as Locale);
}

export default function CertificatesPage() {
    return (
        <div className="min-h-screen bg-background">
            <div className="w-full mx-auto py-12">
                <CertificatesComponents certificateList={certList} />
            </div>
        </div>
    );
}
