import type { Metadata } from 'next';
import { defaultLocale } from '@/types';
import { generateCertificatesMetadata } from '@/lib/metadata';
import CertificatesComponents from '@/features/certificates/components/CertificatesComponents';
import certList from '@/data/certList.json';

export async function generateMetadata(): Promise<Metadata> {
    return generateCertificatesMetadata(defaultLocale);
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
