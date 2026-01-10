'use client';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Card, CardDescription } from '@/components/shared/Cards';
import { Icon } from '@iconify/react';

export const BentoMedia = () => {
    const t = useTranslations('footer.bentomedia');
    return (
        <div className="grid grid-cols-5 grid-rows-6 gap-2 h-full py-6 px-2">
            <Card
                asChild
                variant={'hoverZoom'}
                className="row-span-2 rounded-lg text-card-foreground bg-card"
            >
                <Link
                    href={'https://www.instagram.com/azkacrows/'}
                    target="_blank"
                    aria-label="instagram"
                >
                    <Icon icon="fa7-brands:instagram" className="w-6 h-6 lg:w-12 lg:h-12" />
                </Link>
            </Card>
            <Card
                asChild
                variant={'hoverZoom'}
                className="col-span-2 row-span-2 rounded-lg flex items-center justify-center text-card-foreground bg-card"
            >
                <Link
                    href={'https://www.linkedin.com/in/muhammad-jamal-luthfi/'}
                    target="_blank"
                    aria-label="linkedin"
                >
                    <Icon icon="fa7-brands:linkedin" className="w-6 h-6 lg:w-12 lg:h-12" />
                </Link>
            </Card>
            <Card
                asChild
                variant={'hoverZoom'}
                className="row-span-2 col-start-3 row-start-3 rounded-lg flex items-center justify-center text-card-foreground bg-card"
            >
                <Link href={'https://github.com/azkacrows'} target="_blank" aria-label="github">
                    <Icon icon="fa7-brands:github" className="w-6 h-6 lg:w-12 lg:h-12" />
                </Link>
            </Card>
            <Card
                asChild
                variant={'hoverZoom'}
                className="col-span-2 row-span-2 col-start-3 row-start-5 rounded-lg flex items-center justify-center text-card-foreground bg-card"
            >
                <Link href={'https://codepen.io/azkacrows'} target="_blank" aria-label="codepen">
                    <Icon icon="fa7-brands:codepen" className="w-6 h-6 lg:w-12 lg:h-12" />
                </Link>
            </Card>
            <Card
                asChild
                variant={'hoverZoom'}
                className="row-span-2 col-start-5 row-start-5 rounded-lg flex items-center justify-center text-card-foreground bg-card"
            >
                <Link
                    href={'https://www.codewars.com/users/AxLL'}
                    target="_blank"
                    aria-label="codewars"
                >
                    <Icon icon="simple-icons:codewars" className="w-6 h-6 lg:w-12 lg:h-12" />
                </Link>
            </Card>
            <Card
                variant={'hoverZoom'}
                className="col-span-2 row-span-4 col-start-1 row-start-3 px-4 py-2 md:py-5 group rounded-lg flex items-end justify-center text-card-foreground bg-card"
            >
                <CardDescription className="text-xs sm:text-base font-light tracking-tight text-card-foreground group-hover:text-card">
                    {t('descriptions')}
                </CardDescription>
            </Card>
            <Card
                asChild
                variant={'hoverZoom'}
                className="col-span-2 row-span-4 col-start-4 row-start-1 rounded-lg flex items-center justify-center text-card-foreground bg-card"
            >
                <Link href={'https://wa.me/6283112238106'} target="_blank" aria-label="whatsapp">
                    <Icon icon="fa7-brands:whatsapp" className="w-6 h-6 lg:w-12 lg:h-12" />
                </Link>
            </Card>
        </div>
    );
};
