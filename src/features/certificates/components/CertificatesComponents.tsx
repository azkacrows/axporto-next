'use client';

import { useEffect, useMemo, useState } from 'react';
import { useMediaQuery } from '@/hooks';
import CertificatesCard from '@/features/certificates/components/CertificatesCard';
import { Button } from '@/components/ui';
import { Icon } from '@iconify/react';
import { useTranslations } from 'next-intl';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { CertificateData } from '@/types/features/certificates';

type FilterCategory = 'all' | 'main' | 'additional' | 'event';
type DateSort = 'newest' | 'oldest';

interface Props {
    certificateList: CertificateData[];
}

const parseDate = (dateStr: string): Date => {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
};

function CertificatesComponents({ certificateList }: Props) {
    const t = useTranslations('certificatesPage');
    const { isMobile } = useMediaQuery();
    const [visibleCount, setVisibleCount] = useState(5);
    const [category, setCategory] = useState<FilterCategory>('all');
    const [dateSort, setDateSort] = useState<DateSort>('newest');
    const getCertThumbnail = (fileId?: string) =>
        fileId
            ? // `https://lh3.googleusercontent.com/d/${fileId}=w1080`
              `https://drive.google.com/thumbnail?id=${fileId}&sz=w1080&`
            : '/assets/Placeholder.png';

    const certificateGroups = useMemo(
        () => certificateList[0]?.certificates || [],
        [certificateList]
    );

    const filteredCertificates = useMemo(() => {
        const relevantGroups =
            category === 'all'
                ? certificateGroups
                : certificateGroups.filter((group) => group.folders === category);

        const flattened = relevantGroups.flatMap((group) => group.certificateLists || []);

        // Sort by date based on dateSort state using switch case
        return flattened.sort((a, b) => {
            const dateA = parseDate(a.date).getTime();
            const dateB = parseDate(b.date).getTime();

            switch (dateSort) {
                case 'newest':
                    return dateB - dateA;
                case 'oldest':
                    return dateA - dateB;
                default:
                    return dateB - dateA;
            }
        });
    }, [category, dateSort, certificateGroups]);

    const visibleCertificates = filteredCertificates.slice(0, visibleCount);
    const hasMore = visibleCount < filteredCertificates.length;

    useEffect(() => {
        setVisibleCount(isMobile ? 3 : 5);
    }, [category, isMobile]);

    const handleLoadMore = () => {
        const increment = isMobile ? 3 : 5;
        setVisibleCount((prev) => Math.min(prev + increment, filteredCertificates.length));
    };

    const getCardVariant = (index: number): 'top' | 'bottom' => {
        return isMobile ? 'top' : index % 2 === 0 ? 'top' : 'bottom';
    };

    return (
        <>
            <div className="mb-4 text-center">
                <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
                    <Icon
                        icon={'la:address-card'}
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
                {/* Filter */}
                <div className="pb-12 flex flex-row items-center justify-center gap-4">
                    {/* Category Filter */}
                    <Select
                        value={category}
                        onValueChange={(value) => setCategory(value as FilterCategory)}
                    >
                        <SelectTrigger aria-label="Filter certificates">
                            <SelectValue placeholder={t('select.category.all')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{t('select.category.all')}</SelectItem>
                            <SelectItem value="main">{t('select.category.main')}</SelectItem>
                            <SelectItem value="additional">
                                {t('select.category.additional')}
                            </SelectItem>
                            <SelectItem value="event">{t('select.category.event')}</SelectItem>
                        </SelectContent>
                    </Select>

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

                {/* Certificate list */}
                <div className="flex flex-row items-center-safe justify-center-safe flex-wrap gap-8 mx-auto">
                    {visibleCertificates.map((certificate, index) => (
                        <CertificatesCard
                            key={`${certificate.title}-${index}`}
                            date={certificate.date}
                            title={certificate.title}
                            href={certificate.url}
                            variant={getCardVariant(index)}
                            imageSrc={getCertThumbnail(certificate.fileId)}
                        />
                    ))}
                </div>
            </div>

            {/* Load More Button */}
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
        </>
    );
}

export default CertificatesComponents;
