import type { Metadata } from 'next';
import { defaultLocale } from '@/types';
import { generateExperiencesMetadata } from '@/lib/metadata';
import ExperiencesComponents from '@/features/experiences/components/ExperiencesComponents';

export async function generateMetadata(): Promise<Metadata> {
    return generateExperiencesMetadata(defaultLocale);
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
