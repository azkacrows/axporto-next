import ProjectsComponents from '@/features/projects/components/ProjectsComponents';
import { generateProjectsMetadata } from '@/lib/metadata';
import type { PageProps, Locale } from '@/types';
import type { Metadata } from 'next';
import projectList from '@/data/projectList.json';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    return generateProjectsMetadata(locale as Locale);
}

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-background">
            <div className="w-full mx-auto py-12">
                <ProjectsComponents projects={projectList} />
            </div>
        </div>
    );
}
