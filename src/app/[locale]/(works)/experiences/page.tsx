import type { Metadata } from 'next';
import type { Locale, PageProps } from '@/types';
import { generateExperiencesMetadata } from '@/lib/metadata';
import ExperiencesComponents from '@/features/experiences/components/ExperiencesComponents';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    return generateExperiencesMetadata(locale as Locale);
}

export default function ExperiencesPage() {
    return (
        <div className="min-h-screen bg-background">
            <div className="w-full mx-auto py-12">
                <ExperiencesComponents />
            </div>
        </div>
    );
}
