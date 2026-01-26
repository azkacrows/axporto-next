'use client';
import { PageBadges } from '@/components/shared';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { ProjectsCard } from '@/components/shared';
import projectList from '@/data/projectList.json';

function Projects() {
    const projects = projectList ?? [];

    const getTime = (value: string | null | undefined) => {
        if (!value) return 0;
        const date = new Date(value);
        const time = date.getTime();
        return Number.isNaN(time) ? 0 : time;
    };

    const latestProjects = projects
        .filter((project) => project.title && project.date)
        .sort((a, b) => getTime(b.date) - getTime(a.date))
        .slice(0, 4);

    return (
        <div className="w-full flex flex-col items-center justify-start h-full min-h-[calc(100vh-10rem)] my-8 mx-auto">
            <PageBadges pageName="Portfolio Sections" />
            <div className="w-full h-fit gap-4 mx-auto my-6">
                {/* portfolio card */}
                <div className="flex flex-row items-center-safe justify-center-safe flex-wrap gap-8 mx-auto">
                    {latestProjects.map((project) => (
                        <ProjectsCard
                            key={project.source || project.title}
                            title={project.title}
                            desc={project.desc}
                            techStack={project.techStack}
                            image={project.image || '/assets/Placeholder.png'}
                            demo={project.demo || undefined}
                            source={project.source || undefined}
                            type={project.type}
                        />
                    ))}
                </div>
            </div>
            <div className="w-full h-fit gap-4 mx-auto mt-6 mb-2 flex justify-center items-center">
                <Link href="/projects">
                    <Button size={'lg'} className="py-6 px-4 font-bold text-lg">
                        See More
                    </Button>
                </Link>
            </div>
        </div>
    );
}

export default Projects;
