'use client';

import { Icon } from '@iconify/react';
import { useTranslations } from 'next-intl';

type Experience = {
    role: string;
    typeOfWork: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string[];
};

const formatDateRange = (startDate: string, endDate: string) => {
    const startYear = new Date(startDate).getFullYear();
    const endDateObj = new Date(endDate);
    const now = new Date();
    const isCurrentRole = endDateObj > now;

    if (Number.isNaN(startYear) || Number.isNaN(endDateObj.getFullYear())) {
        return `${startDate} - ${endDate}`;
    }

    return `${startYear} - ${isCurrentRole ? 'Present' : endDateObj.getFullYear()}`;
};

function ExperiencesComponents() {
    const t = useTranslations('experiencesPage');
    const experiences = (t.raw('experiences') as Experience[]) ?? [];
    const sortedExperiences = [...experiences].sort((a, b) => {
        const aDate = new Date(a.startDate).getTime();
        const bDate = new Date(b.startDate).getTime();

        if (Number.isNaN(aDate) || Number.isNaN(bDate)) {
            return 0;
        }

        return bDate - aDate;
    });
    return (
        <>
            <div className="mb-12 text-center">
                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
                    <Icon
                        icon={'la:user-tie'}
                        className="h-8 w-8 text-primary"
                        aria-hidden="true"
                    />
                </div>
                <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    {t('title')}
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{t('subtitle')}</p>
            </div>
            <div className="w-full h-fit gap-4 mx-auto py-8 my-2">
                <div className="flex flex-row items-center-safe justify-center-safe flex-wrap gap-8 mx-auto">
                    <div className="max-w-2xl mx-auto px-6">
                        <div className="relative ml-3">
                            {/* Timeline line */}
                            <div className="absolute left-0 top-4 bottom-0 border-l-2" />
                            {/* yang di loop hanya yg dibawah ini */}
                            {sortedExperiences.map((experience) => (
                                <div
                                    key={`${experience.company}-${experience.startDate}`}
                                    className="relative pl-8 pb-8 last:pb-0"
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute h-3 w-3 -translate-x-1/2 left-px top-2 rounded-full border-2 border-primary bg-background" />
                                    {/* Content */}
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2.5">
                                            <h1 className="text-xl sm:text-2xl font-semibold">
                                                {experience.role}
                                            </h1>
                                        </div>
                                        <div>
                                            <h2 className="text-base sm:text-lg font-medium">
                                                {experience.company} - {experience.typeOfWork}
                                            </h2>
                                            <div className="flex items-center gap-2 mt-2 text-sm font-light text-muted-foreground">
                                                <Icon
                                                    icon="ic:outline-location-city"
                                                    className="h-4 w-4"
                                                />
                                                <span>{experience.location}</span>
                                            </div>
                                            <div className="flex items-center gap-2 mt-2 text-sm font-light text-muted-foreground">
                                                <Icon
                                                    icon="ic:outline-calendar-today"
                                                    className="h-4 w-4"
                                                />
                                                <span>
                                                    {formatDateRange(
                                                        experience.startDate,
                                                        experience.endDate
                                                    )}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-sm sm:text-base text-muted-foreground text-pretty pb-6">
                                            <ul className="space-y-1.5">
                                                {experience.description.map((item, index) => (
                                                    <li
                                                        key={`${experience.company}-${index}`}
                                                        className="relative pl-4 before:absolute before:left-0 before:content-['-'] line-clamp-2"
                                                    >
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ExperiencesComponents;
