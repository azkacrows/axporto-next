'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMediaQuery } from '@/hooks';
import { Button } from '@/components/ui';
import { Icon } from '@iconify/react';
import { ProjectsCard } from '@/components/shared';
import { useTranslations } from 'next-intl';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type DateSort = 'newest' | 'oldest';

type Project = {
    title: string;
    desc: string;
    type: string;
    image: string | null;
    demo: string | null;
    source: string;
    techStack: string[];
    date: string;
};

interface ProjectsComponentsProps {
    projects: Project[];
}

export default function projectcomponents({ projects }: ProjectsComponentsProps) {
    const t = useTranslations('ProjectsPage');
    const { isMobile } = useMediaQuery();
    const [visibleCount, setVisibleCount] = useState(8);
    const [dateSort, setDateSort] = useState<DateSort>('newest');

    const sortedProjects = useMemo(
        () =>
            [...projects].sort((a, b) => {
                const dateA = new Date(a.date).getTime();
                const dateB = new Date(b.date).getTime();

                if (Number.isNaN(dateA) || Number.isNaN(dateB)) {
                    return 0;
                }

                return dateSort === 'newest' ? dateB - dateA : dateA - dateB;
            }),
        [projects, dateSort]
    );

    const visibleProjects = useMemo(
        () => sortedProjects.slice(0, visibleCount),
        [sortedProjects, visibleCount]
    );

    const hasMore = visibleCount < sortedProjects.length;

    useEffect(() => {
        setVisibleCount(isMobile ? 4 : 8);
    }, [isMobile]);

    const handleLoadMore = () => {
        const increment = isMobile ? 4 : 8;
        setVisibleCount((prev) => prev + increment);
    };

    return (
        <>
            <div className="mb-12 text-center">
                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
                    <Icon
                        icon={'la:project-diagram'}
                        className="h-8 w-8 text-primary"
                        aria-hidden="true"
                    />
                </div>

                <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    {t('title')}
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{t('subtitle')}</p>
            </div>
            <div className="w-full h-fit gap-4 mx-auto py-4 my-2">
                <div className="pb-12 flex flex-row items-center justify-center gap-4">
                    {/* Date Filter */}
                    <Select
                        value={dateSort}
                        onValueChange={(value) => setDateSort(value as DateSort)}
                    >
                        <SelectTrigger aria-label="Sort by date">
                            <SelectValue placeholder="Sort by Date" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">{t('select.dateSort.newest')}</SelectItem>
                            <SelectItem value="oldest">{t('select.dateSort.oldest')}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex flex-row items-center-safe justify-center-safe flex-wrap gap-8 mx-auto">
                    {visibleProjects.map((project) => (
                        <ProjectsCard
                            key={project.source || project.title}
                            title={project.title}
                            desc={project.desc}
                            techStack={project.techStack}
                            image={project.image ?? '/assets/Placeholder.png'}
                            demo={project.demo ?? undefined}
                            source={project.source ?? undefined}
                            type={project.type}
                        />
                    ))}
                </div>
                {hasMore && (
                    <div className="w-full h-fit gap-4 mx-auto mt-6 mb-2 flex justify-center items-center">
                        <Button
                            size="lg"
                            className="py-6 px-4 font-bold text-lg"
                            onClick={handleLoadMore}
                        >
                            See More
                        </Button>
                    </div>
                )}
            </div>
        </>
    );
}
